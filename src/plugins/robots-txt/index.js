/**
 * Writes robots.txt for the build.
 *
 * Production (main): everything may be crawled; points crawlers to the sitemap.
 * Review builds (DOCS_REVIEW=1, every branch except main): only Googlebot and Bingbot may fetch pages,
 * so they can read the noindex tag on each page (a page blocked in robots.txt can still be indexed
 * from links, without its content). Every other crawler, including AI crawlers, is blocked.
 * The noindex itself comes from `noIndex` in docusaurus.config.js (meta tag) and the
 * X-Robots-Tag header in the nginx image (also covers llms.txt and other non-HTML files).
 */
const fs = require('fs');
const path = require('path');

module.exports = function robotsTxtPlugin(context, options) {
  const review = !!options.review;
  return {
    name: 'robots-txt',
    async postBuild({siteConfig, outDir}) {
      const site = siteConfig.url.replace(/\/$/, '') + siteConfig.baseUrl.replace(/\/$/, '');
      const lines = review
        ? [
            '# Review build: not for search engines or AI assistants. Only docs.nanocosmos.net is indexed.',
            'User-agent: Googlebot',
            'User-agent: Bingbot',
            'Allow: /',
            '',
            'User-agent: *',
            'Disallow: /',
          ]
        : [
            'User-agent: *',
            'Allow: /',
            'Disallow: /docs-review/',
            '',
            `Sitemap: ${site}/sitemap.xml`,
          ];
      fs.writeFileSync(path.join(outDir, 'robots.txt'), lines.join('\n') + '\n');
    },
  };
};
