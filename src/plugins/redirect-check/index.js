/**
 * /docs-review/redirect-check: a page that checks, on the host it is served from, that every old
 * docs URL still leads to the right page. See SEO-URLS.md.
 *
 * Built into every build (production too, so it can check docs.nanocosmos.net after a launch).
 * It is noindex and /docs-review/ is disallowed in the production robots.txt.
 * The page fetches each old URL from the same origin and classifies the answer:
 *   301      the server redirected (nginx, alternative A)
 *   client   200 with a Docusaurus meta-refresh page (GitHub Pages, or no server rules)
 *   page     the old URL is a page itself (alternative B, or unchanged)
 *   gone     404/410 for the template pages without a successor
 * and compares where it lands with the expected page from this build's redirect map.
 */
const fs = require('fs');
const path = require('path');

const readList = (file) =>
  fs.readFileSync(file, 'utf8').split('\n').map((l) => l.trim()).filter((l) => /^(\d+ )?\//.test(l));

module.exports = function redirectCheckPlugin(context, options) {
  return {
    name: 'redirect-check',
    async postBuild({outDir}) {
      const seo = path.join(context.siteDir, 'seo');
      const target = new Map();
      for (const r of options.redirects || []) for (const f of [].concat(r.from)) target.set(f, r.to);
      const realUrl = (p) => target.get(p) || p;
      const rows = [
        ...readList(path.join(seo, 'old-urls.txt')).map((u) => ({old: u, expect: realUrl(u)})),
        ...readList(path.join(seo, 'gone-urls.txt')).map((u) => ({old: u, expect: null})),
      ];
      const aliases = options.anchorAliases || {};
      const deepLinks = readList(path.join(seo, 'deep-link-samples.txt')).map((l) => {
        const [count, url] = l.split(' ');
        const [page, anchor] = url.split('#');
        const to = realUrl(page);
        return {count: Number(count), old: url, expect: to + '#' + ((aliases[to] || {})[anchor] || anchor)};
      });
      const html = fs
        .readFileSync(path.join(__dirname, 'redirect-check.html'), 'utf8')
        .replace('/*DATA*/null', JSON.stringify({rows, deepLinks}));
      fs.mkdirSync(path.join(outDir, 'docs-review'), {recursive: true});
      fs.writeFileSync(path.join(outDir, 'docs-review', 'redirect-check.html'), html);
    },
  };
};
