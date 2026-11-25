# Old docs URLs, SEO and AI visibility

The docs relaunch (v2a) changes almost every URL. This file explains how the old URLs keep working, the two alternatives we built for it, and which URLs need the most care. It also covers keeping review builds out of search engines.

Background and plan: the "Docs relaunch: protecting our AI and search visibility" doc (claude.ai artifact).

| | Alternative A: 301 redirects | Alternative B: keep old URLs |
|---|---|---|
| Branch | `feature/docs-v2a-seo-301-redirects` | `feature/docs-v2a-seo-keep-old-urls` |
| Idea | New URL scheme everywhere. Every old URL answers with a real HTTP 301 to its new page. | The 52 new pages that replace an old page keep that old URL as their own address. Only merged pages redirect. |
| Old URLs (209) | 206 × 301, 3 unchanged | 54 unchanged, 155 × client redirect |
| Example | `/docs/cloud/srt_ingest` → 301 → `/docs/ingest/srt` | `/docs/cloud/srt_ingest` *is* the SRT page |
| Search and AI risk | Low, once production runs on nginx (or a CDN). A 301 passes on almost all ranking signals. | Lowest for the 54 key pages: nothing moves. Merged pages use client redirects (weaker). |
| Needs | **Production off GitHub Pages**: GitHub Pages can't send 301s. Use the nginx image (k8s) or a CDN with bulk redirects. | Nothing. Works on GitHub Pages as it is today. |
| URLs look like | Clean, consistent: `/docs/player/config` | Mixed: `/docs/nanoplayer/nanoplayer_api` next to `/docs/player/features` |
| Long-term cost | None. The map stays as it is. | Old naming stays forever. A later move to clean URLs means a second migration. |

**Recommendation:** use A if production can move to the nginx image (or a CDN) before launch. If launch has to stay on GitHub Pages, use B. The two can also be combined (see below).

## Facts that shaped this

- **Production is GitHub Pages.** `docs.nanocosmos.net` (repo `nanocosmos/documentation-net`) and `docs.nanocosmos.de` (repo `nanocosmos/documentation`) are both built from `main` by `.github/workflows/deploy.yml`. GitHub Pages serves static files only: no 301s and no headers. The k8s/nginx deploy from GitLab is used for review builds (and GitLab `main`).
- **Client redirects only.** On GitHub Pages, v2a's redirects come from `@docusaurus/plugin-client-redirects`. That plugin writes an HTML page with `<meta http-equiv="refresh">` and JavaScript. The page answers 200, not 301. Google mostly treats it as a redirect. Many AI crawlers don't run JavaScript and may not treat a meta refresh as a permanent move.
- **`.de` is what search engines rank.** In about 20 topic searches (Nov 2026), every docs hit came from `docs.nanocosmos.de`, `documentation.nanocosmos.de` or `docs-test.nanocosmos.de`, never from `.net`. Public GitHub repos (nanocosmos/demo, h5live, replay, webcaster) link to `.de` URLs too.
- **Old deep links carry anchors.** `nanoplayer_api#NanoPlayer` and `nanoplayer_api_errors#media-errors` appear dozens of times in our repos and in public release notes. The new pages have different heading ids.

## On both branches

These parts are the same on both branches (shared commits):

### Only `main` is indexed

Every branch except `main` is built with `DOCS_REVIEW=1` (`.gitlab-ci.yml`). That flag now also makes the build invisible to search engines and AI crawlers:

| Layer | Review build (`DOCS_REVIEW=1`) | Production (`main`) |
|---|---|---|
| HTML | `<meta name="robots" content="noindex, nofollow">` on every page (`noIndex` in `docusaurus.config.js`) | indexable |
| Sitemap | none | `sitemap.xml` |
| `robots.txt` (`src/plugins/robots-txt`) | Googlebot and Bingbot allowed, so they can read the noindex. Every other crawler, including GPTBot, ClaudeBot and PerplexityBot, is blocked. | all allowed, `Disallow: /docs-review/`, `Sitemap:` line |
| HTTP header (nginx image) | `X-Robots-Tag: noindex, nofollow, noarchive` on every response, including `llms.txt` and images (written by the Dockerfile from `DOCS_REVIEW`) | none |

Why not `Disallow: /` for everyone: a URL blocked in robots.txt can still be indexed from links, without its content. Google has to be allowed to fetch the page to see the noindex.

The white-label branches (`feature/whitelabel-*`) are review builds too, so they are noindex as well. If a white-label site ever goes live from its own branch, that branch needs `DOCS_REVIEW=0`.

### `.de` counts as the same site

The `.de` build (`environment.setup.js`, target `gh-pages-de`) now uses `https://docs.nanocosmos.net` as its site URL. Canonical tags, the sitemap and `llms.txt` on `.de` point to `.net`, and the `.de` custom domain stays. Search engines merge the duplicates into `.net` without losing the GitHub links that point to `.de`. The real fix is a host-wide 301 from `.de` to `.net` (see "Outside this repo").

### Every old URL is covered

| File | What it is |
|---|---|
| `seo/old-urls.txt` | The 209 old URLs that must keep working: the live sitemap (Nov 23, 2026), plus `/docs/cloud`, `/docs/nanoplayer` and `/docs/cloud/alerting`, plus 8 URLs that answer 404 today but are indexed or linked on GitHub |
| `seo/gone-urls.txt` | 13 unused Docusaurus template pages (`/blog/*`, `/empty-markdown-page`). They get no successor: 404 on GitHub Pages, 410 Gone on nginx (A). |
| `src/data/redirects-v2.json` | Old URL → new page (generated from `docs-v2/help/docs-changes.mdx`, extended by hand). The one source for client redirects, nginx 301s (A) and the slug picks (B). |
| `seo/deep-link-samples.txt` | The 31 old deep links with anchors used most often in our repos |

Added to the map in this work: `/docs/nanoplayer/nanoplayer_blogposts` and `/docs/tutorial/getting_started` (the table said where they go, but the map had no entry), `/docs/cloud/alerting` (an existing redirect on `main`), `/docs/cloud` and `/docs/nanoplayer` (section roots linked from our skills and website), and 8 indexed 404s, listed in the table below.

### Old anchors find their section

`src/data/anchor-aliases-v2.json` maps old heading ids to new ones, per page. `src/clientModules/anchor-aliases.js` uses it when the `#hash` in the URL matches nothing on the page, then scrolls to the new section and replaces the hash. Redirects keep the fragment (the browser carries it through a 301, and the client redirect appends it), so for example:

```
/docs/nanoplayer/nanoplayer_api_errors#media-errors  →  …/events-errors#media-errors-3xxx   (A)
                                                     →  /docs/nanoplayer/nanoplayer_api_errors#media-errors-3xxx   (B)
```

Tested in headless Chrome on both branches, including the trailing-slash form `nanoplayer_api/#onwarning`. To keep an old anchor, add one line to the JSON. The new heading id is shown in the URL when you click the heading's `#` link.

### Checks

- `node scripts/seo/check-old-urls.js build [--nginx-map file]` checks a build against `seo/old-urls.txt` and `seo/gone-urls.txt`. It exits 1 if any old URL would answer 404, or if a redirect ends on a missing page.
- **`/docs-review/redirect-check`** is in every build, production too. Open it on any host (review deploy, `localhost:3000` after `yarn build && yarn serve`, or later docs.nanocosmos.net). Then press **Run check**, or add `?run=1`. The page fetches all 222 URLs from that host and shows, for each one, `301` / `client` / `page` / `404`/`410`, where it landed, and whether that is the expected page. Below that it lists the top deep links to open by hand. The page is noindex and disallowed in `robots.txt`.

## Alternative A: real 301s (`feature/docs-v2a-seo-301-redirects`)

How it works:

1. `scripts/seo/nginx-redirects.js` reads `src/data/redirects-v2.json` and `seo/gone-urls.txt`. It writes:
   - `redirects-map.conf`: nginx `map $uri $docs_redirect` (each old path with and without a trailing slash) and `map $uri $docs_gone`
   - `redirects.csv`: the same 301s as `source,target,status`, for a CDN or host that imports bulk redirects (Cloudflare Bulk Redirects, Netlify, Vercel)
2. The Dockerfile runs the script after `docusaurus build`. It then runs `check-old-urls.js` with the map, so the image build fails if an old URL would 404.
3. `dockerfile-setup/nginx.conf` includes the map and answers before any file lookup:
   - `410` for gone URLs
   - `301 <new path>$is_args$args` for old URLs. The query string is kept, and the browser keeps the `#fragment`.
   - `absolute_redirect off` moved to server level, so redirects never carry the container port `:5000`.
   - `map_hash_bucket_size 256`: some old paths are longer than the default bucket, and nginx refuses to start without it (found in testing).
4. The client redirect pages stay in the build as a fallback wherever the nginx rules don't run.

Tested with `nginx:stable`:
- `/docs/cloud/srt_ingest`, `/docs/cloud/srt_ingest/` → 301 `/docs/ingest/srt`
- `/docs/nanoplayer/nanoplayer_api?foo=1` → 301 `/docs/player/config?foo=1`
- `/docs` → 301 `/docs/gs/welcome`
- `/blog/first-blog-post` → 410
- an unknown path → 404
- the review image sends `X-Robots-Tag` on everything, including the 301s

**Before launch (the deciding step):** production has to answer with these rules. Options:
1. Serve docs.nanocosmos.net from the GitLab `production` deploy (k8s, this image) and point DNS there. Same for `.de`, or redirect `.de` host-wide.
2. Keep GitHub Pages behind a CDN (e.g. Cloudflare) and import `redirects.csv` as bulk redirects.

Without either, A behaves like v2a today: client redirects only.

## Alternative B: keep the old URLs (`feature/docs-v2a-seo-keep-old-urls`)

How it works:

1. `src/data/old-url-slugs.json` maps a new page (doc id) to the old URL it takes over. Rule: the page's main predecessor. That is the current-generation page (not Dashboard v2/v3 or Webcaster v5) that already redirected to it. Pages that merge many old pages without a clear main one keep their new path: `player/features` (12 old pages), `webcaster/guides` (17), `help/releases` (11), `help/legacy`, `play/technologies`. Pages that are new also keep their new path.
2. `scripts/seo/apply-old-slugs.js` writes `slug:` into each page's frontmatter (`--check` verifies them, for CI). To undo a pick, delete the line from the JSON and run the script again.
3. `docusaurus.config.js` translates everything that was written against the new paths:
   - redirects point to the page's real URL
   - an old URL that is now the page itself is dropped from the redirects
   - the new path redirects to the old URL (`/docs/ingest/srt` → `/docs/cloud/srt_ingest`), so review links and hand-written links still work
   - anchor aliases are re-keyed to the real URL
4. Sidebar `href`s (`sidebars-v2.js`), the footer links and `llms.txt` use the real URLs, so nothing internal links through a redirect.

A selection of the 52 picks:

| New page | Served at (old URL) |
|---|---|
| gs/welcome | `/docs` |
| ingest/srt | `/docs/cloud/srt_ingest` |
| player/config | `/docs/nanoplayer/nanoplayer_api` |
| player/events-errors | `/docs/nanoplayer/nanoplayer_api_errors` |
| player/overview | `/docs/nanoplayer/nanoplayer_introduction` |
| play/latency | `/docs/nanoplayer/nanoplayer_feature_latency_control_modes` |
| protect/tokens | `/docs/nanoplayer/nanoplayer_token_security` |
| api/rest | `/docs/cloud/bintu_api` |
| ingest/whip | `/docs/webrtc/nanostream_webrtc_whip_ingest` |
| analytics/overview | `/docs/cloud/analytics` |
| tools/dashboard | `/docs/dashboard/overview` |

The full list is in `src/data/old-url-slugs.json`. Have the docs team review the picks: a pick decides which old page keeps its ranking.

Trade-offs:
- The URL scheme is mixed, and old product names stay in addresses (`nanoplayer`, `cloud`, `bintu`).
- New pages added later get clean paths, so the mix stays.
- Merged pages still rely on client redirects, so 155 old URLs keep the weaker redirect.
- No infrastructure change is needed for launch.

## Combining A and B

`main-v2` uses both. B gives the URLs: the 54 key pages keep their old address, so nothing moves on GitHub Pages. A adds real 301s for the other 155 old URLs (and 410 for the 13 gone template pages) wherever nginx serves the docs: the GitLab review deploys now, production once it moves off GitHub Pages. On GitHub Pages the nginx part is simply not used, and the client redirects stay as the fallback.

Both read the same list, `scripts/seo/redirects.js`: the raw map (`src/data/redirects-v2.json`) translated for B's old-URL slugs. Without that translation nginx would send a key page at its old URL (`/docs/cloud/srt_ingest`) to the new path, which B redirects back. Checked on the merged branch: `check-old-urls.js --nginx-map` reports 209 old URLs, 54 unchanged pages, 155 × 301, 0 missing, and no 301 points at another redirect.

## URLs to take care of first

Sources: Google and Bing topic searches, public GitHub code search, and the links in our own repos (support bot, Builder Hub skills, dashboard, website, player), counted Nov 23, 2026. Counts are how often the URL appears across those sources.

### Pages

| Old URL | Seen | New page (A) |
|---|---|---|
| `/docs/nanoplayer/nanoplayer_api` (+ trailing `/`) | Top search results; about 80 GitHub files (mostly `.de`); 17 links in our repos | player/config |
| `/docs/nanoplayer/nanoplayer_api_errors` | Results 1–3 for "h5live player error codes"; 11 repo links | player/events-errors |
| `/docs/nanoplayer/nanoplayer_token_security`, `nanoplayer_security_jwt` | Top results for the JWT question; 15 repo links | protect/tokens |
| `/docs/cloud/srt_ingest` | Results 1–2 for SRT ingest; replay READMEs | ingest/srt |
| `/docs/cloud/bintu_api` | Result 1 for "bintu api stream create" | api/rest |
| `/docs/webrtc/nanostream_webrtc_whip_ingest` | Result 1 for WHIP | ingest/whip |
| `/docs/nanoplayer/nanoplayer_feature_latency_control_modes` | Results 1–2; h5live and demo release notes | play/latency |
| `/docs/nanoplayer/nanoplayer_feature_stream_switching`, `nanoplayer_update_source` | ABR question; 12+ GitHub files | player/features |
| `/docs/nanoplayer/nanoplayer_release_history`, `nanoplayer_v5_migration_guide`, `nanoplayer_feature_moq` | 15–17 GitHub files each | help/releases, player/migration, play/technologies |
| `/docs/cloud/analytics`, `/docs/analytics/alerting`, `/docs/analytics/api-docs` | Dashboard and support bot links | analytics/overview, analytics/alerts, api/analytics |
| `/docs/webrtc/nanostream_webrtc_introduction`, `_getting_started`, `_api` | Webcaster README, search | webcaster/overview, webcaster/api |
| `/docs/cloud/guardian`, `/docs/cloud/security`, `/docs/user_roles` | Dashboard links | protect/guardian, protect/overview, tools/users-roles |

### Deep links (anchors)

| Old deep link | Times linked | Lands on |
|---|---|---|
| `nanoplayer_api#NanoPlayer` | 33 | config#config-structure |
| `nanoplayer_api_errors#media-errors` | 24 | events-errors#media-errors-3xxx |
| `nanoplayer_api_errors#stream-errors`, `#network-errors`, `#setup-errors`, `#player-errors`, `#startup-errors`, `#security-errors` | 6–12 each | the matching error section |
| `nanoplayer_api#nanoplayerconfig--codeobjectcode` | 12 | config#config-structure |
| `analytics/api-docs#api-status-codes` | 11 | api/analytics#error-codes |
| `dashboard/live_processing#live-replay` | 10 | live-processing#recording-… |
| `user_roles#user-roles-in-nanostream-cloud` | 9 | users-roles#the-three-roles |
| `nanoplayer_api#onwarning`, `#onready`, `#onactivevideoelementchange`, `#onmetadata` | 2–5 each, plus GitHub release notes | config#events |

Not mapped yet:
- `nanoplayer_api#nanoplayererrorcode--codenumbercode` and `#NanoPlayer..errorcode`: the error codes now live on a different page (events-errors), and an anchor can't move to another page.
- The `nanoplayer_update_source`, `stream_switching` and `webview` anchors: their sections were merged into player/features.

These land at the top of the right page. Add aliases if the docs team wants them.

### Indexed or linked, but 404 today

Now redirected:

| Old URL | Redirects to |
|---|---|
| `/docs/nanoplayer/nanoplayer_feature_security_jwt` | protect/tokens |
| `/docs/cloud/analytics-api`, `/docs/analytics/features/api` | api/analytics |
| `/docs/cloud/worldmap` | analytics/dashboard |
| `/docs/faq/faq_h5live_player_bintu` | help/faq |
| `/docs/nanoplayer/nanoplayer_feature_video_processing` | player/features |
| `/docs/nanostream/ios/bintu_ios_sdk`, `/docs/nanostream/android/nanostream-android-sdk` | help/legacy |

Other dead links in our own repos are the support bot's (`/docs/cloud/troubleshooting`, `/docs/analytics/troubleshooting`, `/docs/cloud/low-latency-optimization` …). Fix them in the bot rather than with redirects.

### Variants to keep in mind

- **Trailing slash** (`nanoplayer_api/`, `nanoplayer_feature_moq/`) is common in GitHub links. A covers it in the nginx map. On GitHub Pages, the client redirect's folder (`…/index.html`) serves it.
- **Mixed case** (`Dashboard_Secure`, `Dashboard_Live_Processing`) must match exactly. The map keeps the original case.
- **Other hosts:** `docs.nanocosmos.de`, `documentation.nanocosmos.de`, `docs-test.nanocosmos.de`, and older player docs on `demo.nanocosmos.de/nanoplayer/docs/...`. See below.

## Outside this repo (to do)

- [ ] **Decide A, B or both**, then merge into v2a.
- [ ] A: move production to the nginx image or put a CDN in front (see above).
- [ ] **docs.nanocosmos.de** → host-wide 301 to docs.nanocosmos.net once production can send 301s. Until then, the canonical change above applies.
- [ ] **docs-test.nanocosmos.de**: an old copy (player 4.9.1 era) on GitHub Pages that still ranks. Remove it, or redirect it to `.net`.
- [ ] **documentation.nanocosmos.de**: no DNS any more, but still indexed. If possible, point it at the redirects.
- [ ] Before launch: export the top pages and AI referral traffic from Search Console and GA4, and add anything missing to `seo/old-urls.txt`.
- [ ] Launch day: submit the sitemap in Google Search Console and Bing Webmaster Tools. Bing feeds ChatGPT search and Copilot.
- [ ] Update the links we control to point at the new URLs directly: nanocosmos/demo, h5live, replay, webcaster READMEs and release notes; nanocosmos-skills; the support bot; the dashboard; the website.
- [ ] After launch: open `/docs-review/redirect-check?run=1` on docs.nanocosmos.net, and watch 404s in Search Console for a month.
- [ ] The legacy docs under `/legacy/...` are indexable and duplicate the old content. Consider noindexing them, or leaving them out of the sitemap.
