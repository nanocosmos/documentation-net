// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion


const getConfig = require('./environment.setup');
const { targetUrl, baseUrl, projectName, cname } = getConfig();

// Dark code blocks in both colour modes, as in the brand design
const lightCodeTheme = require('prism-react-renderer').themes.oneDark;
const darkCodeTheme = require('prism-react-renderer').themes.oneDark;

// Old docs URLs -> new pages (generated from docs-v2/help/docs-changes, the "old URL -> new page" table)
const redirectsMap = require('./src/data/redirects-v2.json');
// Old heading ids -> new heading ids per page, so old deep links (#media-errors) still find their section
const anchorAliasesMap = require('./src/data/anchor-aliases-v2.json');

// SEO alternative B (see SEO-URLS.md): each new page that replaces an old one keeps that old URL as its
// own address (frontmatter `slug:`, written by scripts/seo/apply-old-slugs.js from this file).
// The redirect map and the anchor aliases are written against the new paths (/docs/ingest/srt), so
// they are translated here: redirects point to the page's real URL, an old URL that is now the page
// itself is dropped, and the new path redirects to the old URL (review links, hand-written links).
const oldUrlSlugs = require('./src/data/old-url-slugs.json');
const pageUrl = Object.fromEntries(Object.entries(oldUrlSlugs).map(([id, url]) => ['/docs/' + id, url]));
const realUrl = (p) => pageUrl[p] || p;
const redirectsV2 = redirectsMap
  .map((r) => ({
    to: realUrl(r.to),
    from: [...new Set([...[].concat(r.from), ...(pageUrl[r.to] ? [r.to] : [])])].filter((f) => f !== realUrl(r.to)),
  }))
  .filter((r) => r.from.length);
const anchorAliases = Object.fromEntries(Object.entries(anchorAliasesMap).map(([p, a]) => [realUrl(p), a]));

// Only the production build (main) may be indexed by search engines and AI assistants.
// Every other branch is built with DOCS_REVIEW=1 (see .gitlab-ci.yml) and gets noindex. See SEO-URLS.md.
const isReviewBuild = process.env.DOCS_REVIEW === '1';

console.log('targetUrl: ' + targetUrl);
console.log('baseUrl: ' + baseUrl);
console.log('projectName: ' + projectName);
console.log('cname: ' + cname);

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'nanocosmos Docs',
  tagline: 'Documentation for the nanocosmos real-time video platform: nanoStream and nanoStudio.',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: targetUrl,

  // Set the /<baseUrl>/ pathname under which your site is served
  baseUrl: baseUrl,

  organizationName: 'nanocosmos',
  projectName: projectName, // should be documentation or documentation-net

  trailingSlash: false,
  // Broken links are reported at build time. The docs (docs-v2) should have none; the legacy docs
  // still contain old absolute /docs/... links that now resolve through redirects.
  onBrokenLinks: 'warn',

  // Review builds: <meta name="robots" content="noindex, nofollow"> on every page and no sitemap
  noIndex: isReviewBuild,

  // DOCS_REVIEW=1 builds show the VERIFY open questions (see src/plugins/remark-verify.js)
  customFields: {
    docsReview: isReviewBuild,
    anchorAliases,
  },

  // Resolves old heading ids in deep links (src/clientModules/anchor-aliases.js)
  clientModules: [require.resolve('./src/clientModules/anchor-aliases.js')],

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  staticDirectories: ['static', 'docs/assets/analytics/public'],

  markdown: {
    format: 'mdx',
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        // The docs: source of truth is docs-v2/, served at /docs/<section>/<page>.
        // Writing guide: DOCS-WRITING-GUIDE.md in the repo root.
        docs: {
          path: 'docs-v2',
          routeBasePath: 'docs',
          sidebarPath: require.resolve('./sidebars-v2.js'),
          showLastUpdateTime: true,
          // Passing the flag as an option also keeps review and production builds in separate build caches
          remarkPlugins: [[require('./src/plugins/remark-verify'), {review: process.env.DOCS_REVIEW === '1'}]],
        },
        // The template blog was never used
        blog: false,
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
        gtag: {
          trackingID: 'G-D55K07W445',
          anonymizeIP: true,
        },
      }),
    ],
  ],

  themes: ['docusaurus-theme-search-typesense'],
  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      typesense: {
        typesenseCollectionName: "nanocosmosv2",
        typesenseServerConfig: {
          nodes: [{
            host: "typesense.int.nanostream.cloud",
            port: 443,
            protocol: "https"
          }],
          /**  readonly public key */
          apiKey: "0vXAHCOuFxBJeQqiY6ZJwomakn7VpRs8"
        },
      },
      // Review builds only: banner pointing reviewers to the open questions
      ...(process.env.DOCS_REVIEW === '1' && {
        announcementBar: {
          id: 'docs-review',
          content: 'Review build: open questions are shown in orange boxes. <a href="/docs-review/open-questions">See all open questions</a>',
          isCloseable: false,
        },
      }),
      // Social Card
      image: 'img/social-card.jpeg?v=2',
      docs: {
        sidebar: {hideable: true},
      },
      // Navbar: what the platform does (nanoStream, nanoStudio) and how you use it (Builder Hub & Dashboard, APIs & SDKs)
      navbar: {
        style: 'primary',
        title: 'Docs',
        logo: {
          alt: 'nanocosmos',
          src: 'img/v2/nanocosmos-logo-on-dark.webp',
          href: '/',
          target: '_self',
        },
        items: [
          {type: 'docSidebar', sidebarId: 'start', position: 'left', label: 'Get Started'},
          {type: 'docSidebar', sidebarId: 'nanostream', position: 'left', label: 'nanoStream'},
          {type: 'docSidebar', sidebarId: 'nanostudio', position: 'left', label: 'nanoStudio'},
          {type: 'docSidebar', sidebarId: 'apps', position: 'left', label: 'Builder Hub & Dashboard'},
          {type: 'docSidebar', sidebarId: 'apis', position: 'left', label: 'APIs & SDKs'},
          {to: '/videos', position: 'left', label: 'Video Hub'},
          {type: 'docSidebar', sidebarId: 'help', position: 'left', label: 'Help'},
          {
            href: 'https://builder.nanocosmos.net',
            position: 'right',
            label: 'Start for Free',
            className: 'navbar-cta',
          },
        ],
      },
      // Footer
      footer: {
        style: 'dark',
        logo: {
          alt: 'nanocosmos',
          src: 'img/v2/nanocosmos-logo-on-orange.png',
          href: 'https://www.nanocosmos.net',
          width: 110,
        },
        links: [
          {
            title: 'Platform',
            items: [
              {label: 'Builder Hub', href: 'https://builder.nanocosmos.net'},
              {label: 'nanoStream Dashboard', href: 'https://dashboard.nanostream.cloud/'},
              {label: 'Platform overview', href: 'https://www.nanocosmos.net/platform/'},
              {label: 'Pricing', href: 'https://www.nanocosmos.net/pricing/'},
            ],
          },
          {
            title: 'Docs',
            items: [
              {label: 'Get started', to: realUrl('/docs/gs/welcome')},
              {label: 'Video Hub', to: '/videos'},
              {label: 'Release notes', to: '/docs/help/releases'},
              {label: 'Legacy docs', to: '/legacy/cloud/cloud_overview'},
            ],
          },
          {
            title: 'Resources',
            items: [
              {label: 'Blog', href: 'https://www.nanocosmos.net/blog/'},
              {label: 'Agent Skills on GitHub', href: 'https://github.com/nanocosmos/nanocosmos-skills'},
              {label: 'YouTube', href: 'https://www.youtube.com/@nanocosmos'},
              {label: 'LinkedIn', href: 'https://www.linkedin.com/company/nanocosmos-gmbh/'},
            ],
          },
          {
            title: 'Contact',
            items: [
              {label: 'Get Free Streaming Advice', href: 'https://www.nanocosmos.net/contact/'},
              {label: 'Support', to: realUrl('/docs/help/support')},
              {label: 'nanocosmos.net', href: 'https://www.nanocosmos.net'},
            ],
          },
        ],
        // Page version stamp (brand standard): bump the version with every docs release
        copyright: `© ${new Date().getFullYear()} nanocosmos GmbH<div class="page-version" aria-label="Page version"><span>v<!-- version -->2.0.0<!-- /version --></span><span aria-hidden="true">·</span><span>Updated <!-- updated -->2026-11-17<!-- /updated --></span></div>`,
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
        additionalLanguages: ['bash'],
      },
      colorMode: {
        defaultMode: 'light',
        respectPrefersColorScheme: true,
      },
      metadata: [{ name: 'keywords', content: 'real-time video, live streaming, ultra-low latency, MOQ, nanoStream, nanoStudio, docs, developer docs' }],
    }),
  plugins: [
    // The previous documentation, kept read-only at /legacy/... (old URLs redirect to the new pages)
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'legacy',
        path: 'docs',
        routeBasePath: 'legacy',
        sidebarPath: require.resolve('./sidebars.js'),
      },
    ],
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: redirectsV2,
      },
    ],
    // Review builds only: /docs-review/open-questions lists every VERIFY item
    [require.resolve('./src/plugins/docs-review'), {path: 'docs-v2'}],
    // llms.txt and llms-full.txt for AI assistants
    [require.resolve('./src/plugins/llms-txt'), {path: 'docs-v2', sidebarPath: 'sidebars-v2.js', routeBasePath: 'docs'}],
    // robots.txt: open on production, closed on review builds
    [require.resolve('./src/plugins/robots-txt'), {review: isReviewBuild}],
    // /docs-review/redirect-check: checks every old URL on the host it is served from (SEO-URLS.md)
    [require.resolve('./src/plugins/redirect-check'), {redirects: redirectsV2, anchorAliases}],
  ],
};

module.exports = config;
