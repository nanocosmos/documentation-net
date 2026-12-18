#!/usr/bin/env node
/**
 * Checks that every old docs URL still leads somewhere after the relaunch. See SEO-URLS.md.
 *
 *   node scripts/seo/check-old-urls.js [buildDir] [--nginx-map build/nginx/redirects-map.conf] [--verbose]
 *
 * For each URL in seo/old-urls.txt it reports one of:
 *   page      the build has a real page at that path (best: the URL itself is unchanged)
 *   301       the nginx map answers with a permanent redirect (only with --nginx-map)
 *   client    the build has a Docusaurus client redirect page (meta refresh + JavaScript)
 *   MISSING   nothing: the URL would answer 404
 * Redirect targets are checked too: a redirect to a page that does not exist counts as MISSING.
 * URLs in seo/gone-urls.txt are expected to have no page.
 * Exit code 1 when anything is missing, so CI can run it after `docusaurus build`.
 */
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(name);
  return i === -1 ? undefined : args.splice(i, 2)[1];
};
const nginxMap = flag('--nginx-map');
const verbose = args.includes('--verbose');
const buildDir = path.resolve(args.find((a) => !a.startsWith('--')) || 'build');
const root = path.resolve(__dirname, '../..');

const readList = (file) =>
  fs.readFileSync(path.join(root, file), 'utf8').split('\n').map((l) => l.trim()).filter((l) => l.startsWith('/'));

function htmlFor(p) {
  const clean = p.replace(/\/$/, '');
  const candidates = clean === '' ? ['index.html'] : [clean + '.html', clean + '/index.html'];
  for (const c of candidates) {
    const f = path.join(buildDir, c);
    if (fs.existsSync(f)) return fs.readFileSync(f, 'utf8');
  }
  return null;
}

function clientRedirectTarget(html) {
  const m = html.match(/http-equiv="refresh" content="0; url=([^"]+)"/);
  return m ? m[1].replace(/^https?:\/\/[^/]+/, '').split('#')[0] : null;
}

// nginx map lines look like:   "/docs/cloud/srt_ingest" "/docs/ingest/srt";
const serverRedirects = new Map();
if (nginxMap) {
  for (const m of fs.readFileSync(nginxMap, 'utf8').matchAll(/^\s*"([^"]+)"\s+"([^"]+)";/gm)) serverRedirects.set(m[1], m[2]);
}

const isPage = (p) => {
  const html = htmlFor(p);
  return html !== null && !clientRedirectTarget(html);
};

const counts = {page: 0, '301': 0, client: 0, MISSING: 0};
const problems = [];
for (const url of readList('seo/old-urls.txt')) {
  let kind;
  let target = '';
  if (serverRedirects.has(url)) {
    kind = '301';
    target = serverRedirects.get(url).split('#')[0];
  } else {
    const html = htmlFor(url);
    if (html === null) kind = 'MISSING';
    else if ((target = clientRedirectTarget(html))) kind = 'client';
    else kind = 'page';
  }
  if ((kind === '301' || kind === 'client') && !isPage(target)) {
    problems.push(`${url} -> ${target} (redirect target has no page)`);
    kind = 'MISSING';
  } else if (kind === 'MISSING') {
    problems.push(`${url} (no page, no redirect)`);
  }
  counts[kind]++;
  if (verbose) console.log(`${kind.padEnd(7)} ${url}${target ? ' -> ' + target : ''}`);
}

for (const url of readList('seo/gone-urls.txt')) {
  if (isPage(url)) problems.push(`${url} is listed as gone but still has a page`);
}

const total = Object.values(counts).reduce((a, b) => a + b, 0);
console.log(
  `Old URLs: ${total} | unchanged page ${counts.page} | 301 ${counts['301']} | client redirect ${counts.client} | missing ${counts.MISSING}`
);
if (problems.length) {
  console.log('\nProblems:\n  ' + problems.join('\n  '));
  process.exit(1);
}
