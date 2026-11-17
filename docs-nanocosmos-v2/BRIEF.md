# New nanocosmos docs — writer brief (shared by all writers)

We are rebuilding docs.nanocosmos.net from scratch as the single source of truth for the nanocosmos platform.
You have full freedom to rewrite. The old docs are outdated, duplicated across 4 generations (cloud-frontend v2,
cloud-frontend-v3, dashboard v5, builder-hub), use old names, and are organized by product generation instead of by
what the reader wants to do. Your job: write NEW pages that are accurate, clean, task-oriented and easy to follow.

## Output format (strict)

- One Markdown file per page in `docs-nanocosmos-v2/content/` (relative to the nano-docs repo root).
- Filename = page id with `/` replaced by `__`, e.g. id `ingest/srt` → `ingest__srt.md`.
- Start every file with frontmatter:

```
---
id: ingest/srt
title: SRT ingest
description: One sentence, max ~160 chars, says what the reader gets from this page.
updated: 2026-11-17
---
```

- Do NOT repeat the title as an `# H1` — the site renders it. Start with a 1–3 sentence intro paragraph.
- Use `##` and `###` headings only. Keep paragraphs 2–4 sentences.
- Callouts (GitHub style, one of NOTE / TIP / WARNING / IMPORTANT):
  ```
  > [!TIP]
  > Text.
  ```
- Steps: numbered lists. Options/parameters: GFM tables. Code: fenced blocks with a language (`bash`, `js`, `html`, `json`, `http`, `text`).
- Internal links: `[text](#/page-id)` using the page ids from the IA below (e.g. `[Playback tokens](#/protect/tokens)`). Anchor in same page: `[x](#/page-id#heading-slug)` — prefer whole-page links.
- External links: full https URL.
- End most pages with a short `## Next steps` (2–4 links) — and where a matching Builder Hub tool exists, a callout:
  `> [!TIP]` `> **Try it in the Builder Hub:** ... [Start for Free](https://builder.nanocosmos.net)`.
- Length: as long as needed to be complete, no padding. Typical page 300–1200 words; reference pages can be longer.

## Accuracy rules (most important)

- Facts, hostnames, endpoints, parameter names, code, limits and numbers must come from a real source: the current docs
  pages (fetch them), the local skill files listed for you, or builder.nanocosmos.net. NEVER invent endpoints, params,
  numbers or UI labels. If sources contradict each other or you can't verify something, write the most defensible
  version and add an HTML comment `<!-- VERIFY: what and why -->` at that spot, and list it in your final report.
- Fix known defects while porting: German text left in English pages, `htmlFor` where it should be `for`, broken code
  samples, the stream-state table that describes `deleted` as `ended`, expiring demo JWTs (never paste a real token —
  use placeholders like `<YOUR_JWT>`), internal hosts (`autodevops-prod`, `doc.pages.nanocosmos.de`, `captions-workflow`
  internal links, anything under `gitlab`), and don't copy third-party text.
- Do not reveal anything from `internal/` folders of skills (admin keys, admin endpoints, internal tooling).
- Do NOT restate package prices. Link https://www.nanocosmos.net/pricing/ instead. The free account may be stated:
  "every feature, 50 GB of traffic free every month, no credit card".
- Latency: in docs, technical figures are allowed ONLY if a source states them, and they live mainly on `play/latency`.
  No "100% uptime", "<500ms", "only platform" claims. Say "ultra-low latency".
- Code identifiers stay as they are: `NanoPlayer`, `h5live.*` config keys, `bintu-*` hostnames, `X-BINTU-*` headers,
  `nanoStream.WebRTC`-style namespaces etc. Only prose names change.

## Naming (apply everywhere in prose)

| Use | Instead of |
|---|---|
| nanocosmos / the nanocosmos platform | nanoStream Cloud, nanoStream Platform, bintu.live, cloud frontend (say "formerly nanoStream Cloud" at most once, only on gs/welcome) |
| Two cores, always in this order: **nanoStream** (streaming core) → **nanoStudio** (production core) | |
| nanoStream Player | H5Live Player, nanoPlayer, nanoStream H5Live Player (keep "H5Live" only for the playback technology/protocol) |
| MOQ (Media over QUIC) on first use | MoQ, moq, Live-MoQ |
| nanoStream Dashboard | Cloud Dashboard, nanoStream Cloud dashboard |
| nanoStream Webcaster | nanoStream WebRTC.live, WebRTC client, webcaster lib |
| nanoStream Analytics | Analytics Dashboard (as product name), nanoMetrics |
| nanoStream Guardian (short: Guardian) | |
| nanoStream REST API (explain once: "also called the bintu API — hostnames and headers keep the bintu name") | |
| nanoStream Real-Time API | |
| AI Live Captions (includes translations) | Live Captions, nanoStream Live Captions |
| nanoStudio Chroma | Chroma Key tool, chromakey, nanoChroma |
| Builder Hub | Builders Hub, Test Hub; Instant Live Stream (not "Create a stream"/"Instant Test") |
| On-Demand Recording (Game Round Recording = iGaming use case) | Session Recording |
| Multi-Camera | multicam, stream switching (as product name; "stream switching" is fine as the player feature) |
| Live replay | |
| Adaptive Bitrate Streaming (ABR) / live transcoding | |
| free account | free trial, trial account |
| Agent Skills (AI Skills = Builder Hub page) | AI builder |
| organisation (British spelling is used in product UI; keep consistent: "organisation") | |

Drop/mark as legacy: nanoStream Control, nanoMeet, WebRTC.live, nanoLive, nanoControl.
Lowercase n always: nanocosmos, nanoStream, nanoStudio, even at sentence start.

## Voice

Developer docs: direct, second person ("you"), present tense, short sentences, active voice. Friendly expert colleague.
No marketing fluff, no "leverage", "cutting-edge", "revolutionary". Lead with what the reader can do.
Each page answers: what is it, when to use it, how to do it (steps), reference (options), what can go wrong, next steps.

## Key product facts (from marketing-context, 2026-11)

- Builder Hub https://builder.nanocosmos.net = hands-on entry point to every tool (new users create a free account
  there; existing customers sign in with their Dashboard login; "Skip, just start streaming" = guest Instant Live Stream).
  nanoStream Dashboard https://dashboard.nanostream.cloud = full console (organisation, users, API keys, stream config,
  Live Processing, push targets, Guardian, webhooks). APIs = automation. Dashboard stays; hub runs side by side.
  New users are never sent to the dashboard sign-up.
- Builder Hub tools (exact names): Instant Live Stream, Go Live Workflow, Adaptive Bitrate Streaming, On-Demand Recording,
  AI Live Captions (with translations), Video upload, Multi-Camera, Multi-Player, Live replay, nanoStream Analytics,
  Playback tokens, nanoStudio Chroma (Multi-Brand), AI Skills, Demos.
- Free promotion until 31 December 2026 exists but do NOT put it in docs (time-limited marketing).
- MOQ is the primary playback technology, H5Live the fallback. Ingest: RTMP, SRT, WebRTC/WHIP.
- Agent Skills: `npx skills add nanocosmos/nanocosmos-skills -g`; Claude Code: `claude plugin install nanocosmos@nanocosmos`;
  repo github.com/nanocosmos/nanocosmos-skills. Skills: nanoStream Development, nanoStream Diagnostics, nanoStream
  Analytics, nanoStudio. Works with Claude Code, Cursor, Copilot, Codex, ChatGPT, Windsurf.
- Support CTA: "Get Free Streaming Advice" → https://www.nanocosmos.net/contact/ (verify the support contact/email from
  the current docs `docs/cloud/support`).

## Information architecture (page ids) — link only to these

GET STARTED
- gs/welcome — Welcome (what nanocosmos is, two cores, how to use these docs, paths by role)
- gs/how-it-works — How the platform works (ingest → process → deliver & play → protect → measure; where Builder Hub, Dashboard, APIs fit)
- gs/quickstart — Quickstart: live in 5 minutes (Builder Hub)
- gs/first-stream — Stream from your own encoder and embed the player
- gs/concepts — Key concepts & glossary
- gs/account — Free account, packages & limits
- gs/build-with-ai — Build with AI (Agent Skills, llms.txt)

TOOLS
- tools/builder-hub — Builder Hub (accounts, guest mode, tools, developer mode, AI helper, demos)
- tools/dashboard — nanoStream Dashboard (overview, streams, snippets, organisation overview)
- tools/users-roles — Organisation, users & roles
- tools/which-tool — Builder Hub, Dashboard or API: which to use

NANOSTREAM › INGEST
- ingest/overview — Ingest overview (protocols, endpoints, which to choose)
- ingest/encoders — RTMP ingest & encoder settings (OBS, vMix, Wirecast, ffmpeg; GOP/keyframes, bitrate)
- ingest/srt — SRT ingest
- ingest/whip — WebRTC & WHIP ingest
- ingest/webcaster — Stream from the browser (nanoStream Webcaster overview)
- ingest/security — Ingest security

NANOSTREAM › PROCESS
- process/abr — Adaptive Bitrate Streaming & live transcoding
- process/stream-groups — Stream groups
- process/live-processing — Live Processing (thumbnails, recording, push targets…)
- process/restream — Restream to YouTube, Facebook & other platforms
- process/tags — Stream tags & metadata (incl. timecode/metadata if documented)

NANOSTREAM › DELIVER & PLAY
- play/technologies — Playback technologies: MOQ, H5Live, HLS & browser support
- play/latency — Latency & latency control modes
- play/embed — Embed the player on your website
- play/delivery — Global delivery & nanoStream CDN (regions, failover, firewall/domain allowlist)

NANOSTREAM › PROTECT
- protect/overview — Security overview
- protect/tokens — Playback tokens (JWT)
- protect/revocation — Token revocation & session control
- protect/guardian — nanoStream Guardian (IP, referrer, geo restrictions)
- protect/best-practices — Security best practices

NANOSTREAM › EXPERIENCE
- exp/captions — AI Live Captions & translations
- exp/captions-api — AI Live Captions API
- exp/recording — On-Demand Recording
- exp/multi-camera — Multi-Camera
- exp/replay — Live replay
- exp/multi-player — Multi-Player (several streams on one page)

NANOSTREAM › MEASURE
- analytics/overview — nanoStream Analytics overview (which of the analytics views to use)
- analytics/dashboard — Analytics dashboard tour
- analytics/metrics — Metrics explained
- analytics/alerts — Alerts, monitoring & email notifications

NANOSTUDIO
- studio/overview — nanoStudio overview
- studio/chroma-start — nanoStudio Chroma: getting started
- studio/chroma-tuning — Tune the key
- studio/chroma-outputs — Branded outputs
- studio/chroma-api — nanoStudio Chroma API
- studio/chroma-troubleshooting — Troubleshooting nanoStudio Chroma

APIS & SDKS
- api/overview — APIs & SDKs overview (authentication, API keys, base URLs)
- api/rest — nanoStream REST API (streams, ingest/playout names, states)
- api/webhooks — Webhooks
- api/realtime — nanoStream Real-Time API (recording & switching reference)
- api/analytics — Analytics API
- player/overview — nanoStream Player: introduction & getting started
- player/config — Player configuration reference
- player/features — Player features (fast start, reconnect, autoplay, fullscreen, audio, stream switching, iframe, webview, customization…)
- player/events-errors — Events & error codes
- player/browsers — Supported browsers & devices
- player/migration — Migration & legacy versions (v4 → v5)
- webcaster/overview — nanoStream Webcaster: getting started (v6)
- webcaster/guides — Webcaster guides (devices, input sources, quality, screen sharing, multiple webcasts, reconnect, stats)
- webcaster/api — Webcaster API reference & v5 → v6 migration

HELP
- help/faq — FAQ
- help/troubleshooting — Troubleshooting
- help/network — Network diagnostics
- help/support — Get support
- help/releases — Release notes
- help/legacy — Legacy & retired docs
- help/docs-changes — What changed in the docs (old URL → new page map, renamed terms)

## Final report to return (short)

1. Files written. 2. Every `VERIFY` item. 3. Contradictions found in sources. 4. Anything missing from the old docs you
added, and anything in the old docs you intentionally dropped (and why).
