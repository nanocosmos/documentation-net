/**
 * "Open questions" page for review builds only (DOCS_REVIEW=1).
 * Collects every {/* VERIFY: ... *\/} comment in docs-v2/ at build time and lists them per page at
 * /docs-review/open-questions. Production builds don't get this route.
 */
const fs = require('fs');
const path = require('path');

const VERIFY = /\{\/\*\s*VERIFY:?\s*([\s\S]*?)\s*\*\/\}/g;

function listMdx(dir) {
  return fs.readdirSync(dir, {withFileTypes: true}).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return listMdx(p);
    return /\.mdx?$/.test(e.name) ? [p] : [];
  });
}

module.exports = function docsReviewPlugin(context, options) {
  const docsDir = path.resolve(context.siteDir, options.path || 'docs-v2');
  return {
    name: 'docs-review',
    async loadContent() {
      if (process.env.DOCS_REVIEW !== '1') return null;
      const pages = [];
      for (const file of listMdx(docsDir)) {
        const src = fs.readFileSync(file, 'utf8');
        const items = [...src.matchAll(VERIFY)].map((m) => m[1].replace(/\s+/g, ' '));
        if (!items.length) continue;
        const title = (/^title:\s*"?(.*?)"?\s*$/m.exec(src) || [])[1] || file;
        const id = path.relative(docsDir, file).replace(/\.mdx?$/, '').split(path.sep).join('/');
        pages.push({id, title, items});
      }
      pages.sort((a, b) => a.id.localeCompare(b.id));
      return {pages, total: pages.reduce((n, p) => n + p.items.length, 0)};
    },
    async contentLoaded({content, actions}) {
      if (!content) return;
      const data = await actions.createData('open-questions.json', JSON.stringify(content));
      actions.addRoute({
        path: '/docs-review/open-questions',
        component: '@site/src/plugins/docs-review/OpenQuestions.js',
        modules: {data},
        exact: true,
      });
    },
  };
};
