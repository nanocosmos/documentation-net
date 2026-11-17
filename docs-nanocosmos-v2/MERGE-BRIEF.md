# Merge brief: one page per feature, "Set it up" with tabs

Decision (2026-11-17): the docs separate WHAT the product does (nanoStream, nanoStudio) from HOW you use it
(Builder Hub & Dashboard, APIs & SDKs). Each feature is documented ONCE, on its feature page. The separate
Builder Hub tool pages (hub/*) are merged into their feature pages and then deleted.

## Tab syntax (the site renders this)

    ## Set it up

    :::tabs
    @tab Builder Hub
    ...markdown...
    @tab Dashboard
    ...markdown...
    @tab API
    ...markdown...
    :::

Rules:
- Tab labels exactly: `Builder Hub`, `Dashboard`, `API` (in that order). Omit a tab only if that way genuinely
  doesn't exist for the feature; then say so in one line before the tabs (e.g. "There is no Dashboard setting for
  this; use the Builder Hub or the API."). The reader's tab choice is remembered across pages, so keep the labels
  identical everywhere.
- NO `##` or `###` headings inside a tab (they would break the page outline). Use **bold lead-ins**, numbered steps,
  tables, code blocks and callouts.
- Each tab: who can use it (one line, e.g. "Guest, free account or existing customer", from the hub page),
  numbered steps with exact UI labels, what you get. Keep the hub page's live-UI labels; they were verified against
  the live hub v1.55.8.
- Things that are the same for every way (concepts, limits, options, troubleshooting) stay OUTSIDE the tabs, once.
- Merge, don't append: the feature page probably already has sections like "In the Builder Hub", "In the Dashboard",
  "With the API" or "How to enable". Fold those into the tabs and remove the old sections, so nothing is said twice.
  Keep every fact, every VERIFY comment and every code sample from both pages unless it's a true duplicate. Long API
  reference material (full parameter tables, many endpoints) can stay in its own section after "Set it up"; the API
  tab then shows the minimal call and links down to it.
- Replace the "See the [Builder Hub guide](#/hub/...)" sentence in TIP boxes: the TIP box keeps just
  "**Try it in the Builder Hub:** ... [Start for Free](https://builder.nanocosmos.net)".
- Set `updated: 2026-11-17` in frontmatter. Follow BRIEF.md for naming, voice and accuracy.
- Edit/Write tools only. Do NOT delete files; just report which hub file is fully merged.
