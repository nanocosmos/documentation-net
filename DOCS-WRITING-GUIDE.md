# Writing the nanocosmos docs

The docs live in `docs-v2/` and are served at `/docs/<section>/<page>`. Each page is one `.mdx` file; edit it directly.
The previous documentation stays read-only in `docs/` and is served at `/legacy/...`; old URLs redirect to the new pages.

Preview locally: `yarn start` (review mode: `DOCS_REVIEW=1 yarn start`). Build: `yarn build` (checks links).

## Structure

The docs separate **what the platform does** from **how you use it**:

| Navbar | Folder(s) | Sidebar id |
|---|---|---|
| Get Started | `gs/` | `start` |
| nanoStream | `ingest/`, `process/`, `play/`, `protect/`, `analytics/`, `exp/` (Ingest → Process → Deliver & play → Protect → Measure → Experience) | `nanostream` |
| nanoStudio | `studio/` | `nanostudio` |
| Builder Hub & Dashboard | `tools/`, `hub/` | `apps` |
| APIs & SDKs | `api/`, `player/`, `webcaster/`, `ai/` | `apis` |
| Video Hub | `src/pages/videos.js` + `src/data/video-hub.json` | – |
| Help | `help/` | `help` |

Every feature is documented **once**, on its feature page. How to set it up in each tool goes in a **Set it up** section
with tabs (below). The Builder Hub sidebar links to those pages with `?way=builder-hub`, which opens the Builder Hub tab.
New page: create the file, then add its id to `sidebars-v2.js`.

## Page format

```mdx
---
title: "SRT ingest"
description: "One sentence, max ~160 characters: what the reader gets from this page."
sidebar_label: "SRT ingest"
---

Intro paragraph, 1–3 sentences. No `# H1` (the title is rendered).

## Section
```

- `##` and `###` headings only; paragraphs of 2–4 sentences; numbered lists for steps; tables for options.
- Code blocks always have a language (`bash`, `js`, `html`, `json`, `http`, `text`).
- Internal links point to the file: `[Playback tokens](../protect/tokens.mdx)`. External links: full https URL.
- End most pages with `## Next steps` (2–4 links) and, where a Builder Hub tool exists, a tip box with
  `[Start for Free](https://builder.nanocosmos.net)`.

### Callouts

```mdx
:::tip
Text.
:::
```
Types: `note`, `tip`, `info`, `warning`, `danger`.

### Set it up: one tab per way in

```mdx
## Set it up

<Tabs groupId="way-in" queryString="way">
<TabItem value="builder-hub" label="Builder Hub">

1. Steps with the exact UI labels…

</TabItem>
<TabItem value="dashboard" label="Dashboard">

…

</TabItem>
<TabItem value="api" label="API">

…

</TabItem>
</Tabs>
```
Keep the labels and values exactly as above, in that order; the reader's choice carries over to every page. Leave a tab
out only if that way doesn't exist and say so in one line above the tabs. No `##`/`###` headings inside tabs.
`Tabs`, `TabItem`, `VideoCard`, `Figure` and `Verify` are available on every page without an import.

### Images and videos

```mdx
<Figure src="/img/v2/docs/obs-srt-eu.png" alt="What the image shows" caption="Why it matters." />
<Figure src="https://www.nanocosmos.net/wp-content/uploads/....png" alt="…" caption="…" dark />
<VideoCard title="How to set up secure playback tokens" url="https://www.youtube.com/watch?v=tiaL9M8YVjc" />
```
`dark` puts an image made for dark backgrounds (white text) on a navy panel. Put new image files in
`static/img/v2/docs/`. Website images may stay on www.nanocosmos.net. Current UI only: no screenshots of legacy
dashboards, nothing showing "nanoStream Cloud", customer names, tokens, API keys or internal hosts.

### MDX gotchas

Outside code, `{`, `}` and `<` have a meaning in MDX. Write `\{`, `\}` and `&lt;`, or put the text in backticks.
Use `<br />`, not `<br>`.

## Open questions (review mode)

Mark anything that still needs a product decision or fact check with an MDX comment, right where it applies:

```mdx
{/* VERIFY: default token lifetime: 2 weeks (Dashboard docs) or 24 h (revocation page)? */}
```

Production builds drop these comments. Review builds (`DOCS_REVIEW=1`) show each one as an "Open question" box and
list them all at `/docs-review/open-questions`. When a question is settled, fix the text and delete the comment.

## Accuracy

Facts, hostnames, endpoints, parameters, code, limits and numbers must come from a real source (the product, the API
specs, the Builder Hub). Never invent them; if unsure, write the most defensible version and add a VERIFY comment.
Never paste a real JWT or API key: use placeholders such as `<YOUR_JWT>` in code (or `&lt;YOUR_JWT&gt;` in prose).
Don't restate prices; link https://www.nanocosmos.net/pricing/. The free account may be stated: "every feature,
50 GB of traffic free every month, no credit card". Latency figures only on `play/latency` and only with a source;
no "100% uptime", "<500ms" or "the only…" claims. Code identifiers keep their names (`NanoPlayer`, `h5live.*`,
`bintu-*` hosts, `X-BINTU-*` headers).

## Naming

| Use | Not |
|---|---|
| nanocosmos / the nanocosmos platform | nanoStream Cloud, nanoStream Platform, bintu.live |
| nanoStream (streaming core) → nanoStudio (production core), always in this order | |
| nanoStream Player (H5Live only for the technology) | H5Live Player, nanoPlayer |
| MOQ (Media over QUIC on first use) | MoQ |
| nanoStream Dashboard · nanoStream Webcaster · nanoStream Analytics · nanoStream Guardian | Cloud Dashboard, WebRTC.live |
| nanoStream REST API ("also called the bintu API" once) · nanoStream Real-Time API | |
| AI Live Captions · nanoStudio Chroma · On-Demand Recording · Multi-Camera · Live replay | Live Captions, chromakey, Session Recording, multicam |
| Builder Hub · Instant Live Stream · free account · Agent Skills (AI Skills = the hub page) | Builders Hub, Create a stream, Instant Test, free trial |

Lowercase n always (nanocosmos, nanoStream, nanoStudio). The Builder Hub has no AI inside: "What do you want to
build?" matches your words to pre-set use-case profiles. AI is optional and means the reader's own assistant with our
Agent Skills.

## Voice

Direct, second person, present tense, short sentences, active voice, a friendly expert colleague. No "leverage",
"cutting-edge", "seamless", "revolutionary". Each page answers: what is it, when to use it, how to do it, reference,
what can go wrong, next steps.

## Video Hub

Videos and learning journeys are data in `src/data/video-hub.json`. A journey step is either `{"video": "<YouTube id>",
"why": "…"}` or a placeholder `{"todo": "Video title", "why": "…", "doc": "<page id>"}` for a video still to produce.
`review` notes on a video only show in review builds. Visuals and videos still to produce: `DOCS-VISUALS-NEEDED.md`.
