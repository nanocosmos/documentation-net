# Media brief: add images and videos to the new docs

The new docs have no images or videos yet. Add the visuals that genuinely help a reader understand or follow a page:
diagrams of how things connect, screenshots of the CURRENT UI for step-by-step pages, workflow images, and short
videos that show a feature. Quality over quantity: typically 1–3 visuals on a page that benefits, none on pages
where a picture adds nothing (pure reference tables, legal, changelogs).

## Syntax (the build handles download, optimisation and embedding)

Image, with an optional caption as the title:

    ![Short alt text describing the image](https://www.nanocosmos.net/wp-content/uploads/....png "Caption shown under the image.")

A local file from a sibling repo (in the folder that contains nano-docs/) — use a path relative to the docs folder:

    ![Alt](../marketing-assets/some-folder/diagram.png "Caption.")

Video (YouTube), on its own line; renders as a thumbnail card that opens the video:

    ::video[Title of the video](https://www.youtube.com/watch?v=VIDEO_ID)

Put the image right after the paragraph it illustrates, never inside a `:::tabs` block heading line (images inside tab
panes are fine). Alt text says what the image shows; the caption says why it matters, in docs voice (BRIEF.md rules).

## Where to look

1. **Current docs.nanocosmos.net**: the old page(s) that map to your new page are listed in
   content/help__docs-changes.md (redirect table). Fetch them (Bash curl with allowed_domains
   ["docs.nanocosmos.net"]) and list every `<img>` and YouTube/video embed. Docusaurus image URLs are usually
   `https://docs.nanocosmos.net/assets/images/...`.
2. **The website**: https://www.nanocosmos.net (homepage incl. "The Platform" section diagram
   https://www.nanocosmos.net/wp-content/uploads/2026/06/nanocosmos_The-Platform-workflow_v2b_Workflow-6-complex.png ),
   /platform/, /platform/nanostream/, /platform/nanostudio-chroma/, solution pages, and https://www.nanocosmos.net/staging/
   (allowed_domains ["www.nanocosmos.net"]). Blog posts announcing features often carry good diagrams.
3. **Local repos** next to nano-docs/ (the folder that contains it): e.g. homepage-ai/ (assets, instant-tests),
   nanochroma-documentation/, chromakey-tuner-demo/, nano-chroma-pitch-deck/, marketing-assets/, Design-assets/,
   my-website/, live-plus-replay/, stream-switching-demo/, captions-workflow/, builder-hub/. Use `find` to list images.
   Ignore homepage-ai/drafts/, homepage-ai-old/, node_modules, and anything that is a draft or internal-only.
4. **YouTube**: videos linked from the old docs or the website (nanocosmos channel). Before using one, confirm it
   exists: `curl -s "https://www.youtube.com/oembed?url=<VIDEO_URL>&format=json"` (allowed_domains
   ["www.youtube.com"]) must return JSON with a title. Use that title (cleaned up to our naming rules) in ::video[].

## Rules

- **Current only.** Never use screenshots of legacy UI: Dashboard v2/v3/v4 ("cloud-frontend"), Webcaster v5, Player v4,
  anything branded "nanoStream Cloud", "bintu.live", old logos. If the only screenshot shows outdated UI or old names,
  skip it and note it in your report as "needs a new screenshot". Diagrams with old product names: skip and report.
- **Public hosts only.** Remote images must be on www.nanocosmos.net, docs.nanocosmos.net or i.ytimg.com. Never link
  web.pages.gitlab.nanocosmos.cloud, gitlab, kinsta-test, nanocosmos.de or other hosts (a local file from a repo is
  fine instead; the build copies it).
- **Check every image**: remote URLs must return HTTP 200 (curl -sI). For local files, look at the image (Read tool) to
  confirm it shows what you claim and has no internal data (API keys, tokens, customer names, emails, real org hashes).
- **No customer logos, names or footage** unless it is already on the public website as an approved case study.
  The website's live-dealer demo imagery (used in the Platform diagram / Chroma material) is fine.
- Don't duplicate: the same image should appear on at most one page, the one where it explains the most.
- Edit only your assigned files, with the Edit tool. Do not change text beyond a short lead-in sentence for a visual.

## Report back (short)

Per page: what you added (image/video + source), and a list of visuals that SHOULD exist but don't (e.g. "Builder Hub
Instant Live Stream screen — needs a current screenshot"), so the team can produce them.
