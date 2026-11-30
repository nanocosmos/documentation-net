/**
 * The old -> new docs URL redirects as they are actually served. One source for the Docusaurus
 * client redirects (docusaurus.config.js) and the nginx 301 map (scripts/seo/nginx-redirects.js).
 * See SEO-URLS.md, "Combining A and B".
 *
 * src/data/redirects-v2.json and src/data/anchor-aliases-v2.json are written against the new paths
 * (/docs/ingest/srt). With alternative B, each new page that replaces an old one keeps that old URL
 * as its own address (src/data/old-url-slugs.json, frontmatter `slug:`). So the map is translated:
 * redirects point to the page's real URL, an old URL that is now the page itself is dropped, and the
 * new path redirects to the old URL (review links, hand-written links).
 */
const redirectsMap = require('../../src/data/redirects-v2.json');
const anchorAliasesMap = require('../../src/data/anchor-aliases-v2.json');
const oldUrlSlugs = require('../../src/data/old-url-slugs.json');

const pageUrl = Object.fromEntries(Object.entries(oldUrlSlugs).map(([id, url]) => ['/docs/' + id, url]));
const realUrl = (p) => pageUrl[p] || p;

const redirects = redirectsMap
  .map((r) => ({
    to: realUrl(r.to),
    from: [...new Set([...[].concat(r.from), ...(pageUrl[r.to] ? [r.to] : [])])].filter((f) => f !== realUrl(r.to)),
  }))
  .filter((r) => r.from.length);

const anchorAliases = Object.fromEntries(Object.entries(anchorAliasesMap).map(([p, a]) => [realUrl(p), a]));

module.exports = {redirects, anchorAliases, realUrl};
