#!/usr/bin/env node
/**
 * SEO alternative B: new pages keep the URL of their main old page. See SEO-URLS.md.
 *
 *   node scripts/seo/apply-old-slugs.js           write `slug:` into the frontmatter of each page
 *   node scripts/seo/apply-old-slugs.js --check   only check that the frontmatter matches (CI)
 *
 * src/data/old-url-slugs.json maps a doc id (docs-v2/<id>.mdx) to the old URL it takes over,
 * e.g. "ingest/srt": "/docs/cloud/srt_ingest". Docusaurus slugs are relative to the docs route
 * (/docs), so that page gets `slug: /cloud/srt_ingest`. Pages missing from the file keep their
 * new path. Removing an entry and re-running removes the slug again.
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '../..');
const docsDir = path.join(root, 'docs-v2');
const slugs = require(path.join(root, 'src/data/old-url-slugs.json'));
const check = process.argv.includes('--check');

const toSlug = (url) => url.replace(/^\/docs/, '') || '/';
const files = (dir) =>
  fs.readdirSync(dir, {withFileTypes: true}).flatMap((e) =>
    e.isDirectory() ? files(path.join(dir, e.name)) : /\.mdx?$/.test(e.name) ? [path.join(dir, e.name)] : []
  );

let changed = 0;
const wrong = [];
for (const file of files(docsDir)) {
  const id = path.relative(docsDir, file).replace(/\.mdx?$/, '').split(path.sep).join('/');
  const src = fs.readFileSync(file, 'utf8');
  const fm = src.match(/^---\n([\s\S]*?)\n---\n/);
  if (!fm) continue;
  const want = slugs[id] ? toSlug(slugs[id]) : null;
  const current = (fm[1].match(/^slug:\s*(.+)$/m) || [])[1];
  const have = current ? current.trim().replace(/^["']|["']$/g, '') : null;
  if (have === want) continue;
  if (check) {
    wrong.push(`${id}: slug is ${have || '(none)'}, expected ${want || '(none)'}`);
    continue;
  }
  let body = fm[1].replace(/^slug:.*\n?/m, '').replace(/\n$/, '');
  if (want) body += `\nslug: "${want}"`;
  fs.writeFileSync(file, src.replace(fm[0], `---\n${body}\n---\n`));
  changed++;
}

for (const id of Object.keys(slugs)) {
  if (!['.mdx', '.md'].some((e) => fs.existsSync(path.join(docsDir, id + e)))) wrong.push(`${id}: no such page in docs-v2`);
}

if (wrong.length) {
  console.error('old-url slugs out of sync (run node scripts/seo/apply-old-slugs.js):\n  ' + wrong.join('\n  '));
  process.exit(1);
}
console.log(check ? 'old-url slugs: in sync' : `old-url slugs: ${changed} page(s) updated`);
