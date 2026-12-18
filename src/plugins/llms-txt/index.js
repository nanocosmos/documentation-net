/**
 * Writes llms.txt (index) and llms-full.txt (all pages as plain Markdown) into the build output,
 * in sidebar order, for AI assistants. No dependencies.
 */
const fs = require('fs');
const path = require('path');

function sidebarIds(sidebars) {
  const ids = [];
  const visit = (item) => {
    if (typeof item === 'string') ids.push(item);
    else if (item && item.type === 'doc') ids.push(item.id);
    else if (item && Array.isArray(item.items)) item.items.forEach(visit);
  };
  Object.values(sidebars).forEach((list) => list.forEach(visit));
  return [...new Set(ids)];
}

function toPlainMarkdown(src) {
  return src
    .replace(/^---\n[\s\S]*?\n---\n/, '')
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
    .replace(/<VideoCard\s+title=\{"([^"]*)"\}\s+url=\{"([^"]*)"\}\s*\/>/g, 'Video: [$1]($2)')
    .replace(/<Figure\s+src=\{"([^"]*)"\}\s+alt=\{"([^"]*)"\}[^>]*\/>/g, '![$2]($1)')
    .replace(/<TabItem[^>]*label="([^"]*)"[^>]*>/g, '**$1**')
    .replace(/<\/?(Tabs|TabItem)[^>]*>/g, '')
    .replace(/\\([{}])/g, '$1')
    .replace(/&lt;/g, '<')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

module.exports = function llmsTxtPlugin(context, options) {
  const {siteDir, siteConfig} = context;
  const docsDir = path.resolve(siteDir, options.path || 'docs-v2');
  const sidebars = require(path.resolve(siteDir, options.sidebarPath || 'sidebars-v2.js'));
  const base = siteConfig.url.replace(/\/$/, '') + siteConfig.baseUrl.replace(/\/$/, '') + '/' + (options.routeBasePath || 'docs');
  return {
    name: 'llms-txt',
    async postBuild({outDir}) {
      const head = [
        '# nanocosmos documentation',
        '',
        '> nanocosmos is a real-time video platform with two cores: nanoStream (ingest, processing, global delivery, playback, security, analytics) and nanoStudio (cloud production tools such as nanoStudio Chroma). Start free in the Builder Hub: https://builder.nanocosmos.net',
        '',
      ];
      const index = [...head];
      const full = [...head];
      for (const id of sidebarIds(sidebars)) {
        const file = ['.mdx', '.md'].map((e) => path.join(docsDir, id + e)).find((f) => fs.existsSync(f));
        if (!file) continue;
        const src = fs.readFileSync(file, 'utf8');
        const title = (/^title:\s*"?(.*?)"?\s*$/m.exec(src) || [])[1] || id;
        const desc = (/^description:\s*"?(.*?)"?\s*$/m.exec(src) || [])[1] || '';
        // A page with a `slug:` (SEO alternative B: it keeps its old URL) is served there, not at its id
        const slug = (src.match(/^---\n[\s\S]*?^slug:\s*["']?([^"'\n]+)["']?\s*$[\s\S]*?^---/m) || [])[1];
        const url = slug ? `${base}${slug === '/' ? '' : slug}` : `${base}/${id}`;
        index.push(`- [${title}](${url}): ${desc}`);
        full.push('', '---', '', `# ${title}`, '', `Source: ${url}`, '', desc, '', toPlainMarkdown(src));
      }
      fs.writeFileSync(path.join(outDir, 'llms.txt'), index.join('\n') + '\n');
      fs.writeFileSync(path.join(outDir, 'llms-full.txt'), full.join('\n') + '\n');
    },
  };
};
