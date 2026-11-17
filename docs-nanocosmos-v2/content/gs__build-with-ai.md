---
id: gs/build-with-ai
title: Build with AI
description: Add the nanocosmos Agent Skills to your own AI assistant, from the Builder Hub or the command line, and point it at these docs via llms.txt.
updated: 2026-11-17
---

You can build, fix and check your streams by asking your own AI assistant in plain words. Our **Agent Skills** teach assistants such as Claude Code, Cursor, Copilot, Codex, ChatGPT and Windsurf how the nanocosmos platform works, and these docs are published in a form AI assistants read directly. AI is an extra way in: every tool works without it.

## Agent Skills

Agent Skills are packages of instructions, references and scripts in the open Agent Skills format. Add them once, and your assistant knows how to create streams, write player pages, read your numbers and diagnose problems, using your own credentials.

| Skill | What it covers | Try asking | Made for |
|---|---|---|---|
| **nanoStream Development** | Ingest with OBS or ffmpeg (RTMP, SRT), every way to play a stream, nanoStream Player setups, secure playback with tokens, Adaptive Bitrate Streaming | "Build me a player page for my stream." | Developers and integrators |
| **nanoStream Diagnostics** | Troubleshoot your own streams: is it really live, keyframe intervals, token checks, plus guides for ingest, playback, quality, latency, captions and recording | "Why does my stream take five seconds to start?" | Anyone running streams, with your API key |
| **nanoStream Analytics** | Ask your own nanoStream Analytics: buffering, latency, startup time, playback errors by country or browser, usage. Read-only. | "What was our buffering last night, per country?" | Anyone with an Analytics dashboard account |
| **nanoStudio** | nanoStudio Chroma: server-side chroma key and branded outputs, one green-screen feed in, a branded stream out per brand | "Set up three branded outputs from one green-screen feed." | Producers and operators |

The repository also holds **Dark Neutral Studio**, a design system (colours, CSS, layout, status styles) for broadcast and video tool pages that match the nanoStream Player pages. It's made for frontend developers.

All skills: [github.com/nanocosmos/nanocosmos-skills](https://github.com/nanocosmos/nanocosmos-skills).

## Set it up

The skills run in your assistant with your own credentials, so to use them on your own streams you need a free account or your existing login. Pick how you add them:

:::tabs
@tab Builder Hub
**Who can use it:** everyone, as a guest, with a free account or as an existing customer.

**Add the skills from AI Skills:**

1. Open [builder.nanocosmos.net](https://builder.nanocosmos.net) and click **AI Tools › AI Skills** at the bottom of the menu.
2. Pick the skills you need. Each card shows what the skill covers, a question to **Try asking**, who it's **Made for**, and **View on GitHub ↗**, as in the table above.
3. Follow **How to add the skills** on that page. It shows the same commands as the **Any assistant** and **Claude Code** tabs.
4. **All skills on GitHub ↗** opens the repository.

**Ask the question box:** the box under **AI Tools** (*How do I…, where is…*) finds the hub tool or docs page for what you type.

1. Click the box and type a few words, for example *record a stream* or *why does my stream buffer*.
2. Results appear as you type. For a tool or a place in the hub (*live wall*, *packages*), you get the matching hub tools. For a how-to or why question, you get up to three pages **From the docs**, plus the best hub tool **In the hub** when one fits.
3. Click a result. A docs page opens inside the hub, with the tool that does what it describes beside it (**Try it in the hub**) and **More from the docs**. **Open in the docs ↗** opens it on the docs site.

The box matches key words against the hub's tools and the docs search, so short questions with the key words work best. Release notes and changelogs only show when you ask for them, for example *changelog*.
@tab Any assistant
**Who can use it:** anyone with Cursor, Copilot, Codex, Windsurf, Claude Code or another assistant that reads Agent Skills.

1. Run this and pick your assistant:

   ```bash
   npx skills add nanocosmos/nanocosmos-skills -g
   ```

   Or with the GitHub CLI:

   ```bash
   gh skill install nanocosmos/nanocosmos-skills
   ```

2. Give the skills your credentials as described in [Give the skills your credentials safely](#/gs/build-with-ai#give-the-skills-your-credentials-safely).
3. Ask in plain words, for example *Is my stream really live, and why does it take five seconds to start?*

**By hand:** copy a skill's folder into your assistant's skills or rules folder, or point your assistant at the skill's `SKILL.md`.
@tab Claude Code
**Who can use it:** anyone using Claude Code. This installs one plugin with every skill.

1. Add the marketplace, then install the plugin:

   ```bash
   claude plugin marketplace add nanocosmos/nanocosmos-skills
   claude plugin install nanocosmos@nanocosmos
   ```

2. Give the skills your credentials as described in [Give the skills your credentials safely](#/gs/build-with-ai#give-the-skills-your-credentials-safely).
3. Ask in plain words, for example *Is my stream really live, and why does it take five seconds to start?*
:::

Every route and the full instructions are in the [repository README](https://github.com/nanocosmos/nanocosmos-skills#install).

## Give the skills your credentials safely

The skills read credentials from environment variables or an environment file, never from the chat:

| Variable | Used by | What it is |
|---|---|---|
| `BINTU_API_KEY` | nanoStream Development, nanoStream Diagnostics, nanoStudio | Your organisation's API key (`nanoAdmin` only). See [APIs & SDKs overview](#/api/overview). |
| `NANO_API_TOKEN` | nanoStream Analytics | An expiring access token for the Analytics API (recommended) |
| `ANALYTICS_EMAIL`, `ANALYTICS_PASSWORD` | nanoStream Analytics | Your Analytics login, as an alternative to the token |

Each skill's README names the variables it needs and where it looks for the file. You can create an expiring access token in the Builder Hub under **Build › Security › Manage tokens** (**Create an access token**), or mint one yourself: see [Access tokens](#/api/overview#access-tokens).

> [!WARNING]
> Never paste an API key, password or token into the chat with your assistant. Put it in the environment file the skill's instructions describe. Prefer an expiring access token over the API key where the skill supports one.

<!-- VERIFY: exact variable per skill (nanoStudio and nanoStream Development may use other names) against the README of github.com/nanocosmos/nanocosmos-skills. -->

## Example prompts

Once the skills are added, ask in plain words:

- "Create a stream with Adaptive Bitrate Streaming and give me the OBS settings."
- "Send a test stream to XXXXX-YYYYY with ffmpeg for five minutes."
- "Is my stream XXXXX-YYYYY live, and is its keyframe interval right?"
- "Which countries had the highest buffering ratio this week?"
- "Embed my stream on a page with a secure playback token."

## These docs for AI assistants: llms.txt

The docs are available as plain text for AI assistants at:

- `https://docs.nanocosmos.net/llms.txt`: an index of every page with a one-line summary
- `https://docs.nanocosmos.net/llms-full.txt`: the full text of the docs in one file

Point your assistant or your own tooling at these files instead of letting it crawl the HTML pages. They follow the same structure as this site, so the page names in these docs match what the assistant cites.

<!-- VERIFY: llms.txt and llms-full.txt do not exist on docs.nanocosmos.net today (both return 404 on 2026-11-17). They must be generated when the new docs site launches; confirm the final URLs and file names. -->

## AI on the Builder Hub entry page

The [Builder Hub](#/tools/builder-hub) entry page asks *What do you want to build with real-time video?* Describe your idea in a sentence, and the hub opens with the tools your industry uses most. **AI Tools** at the bottom of the menu holds **AI Skills** and the question box, both described in the **Builder Hub** tab above.

## What can go wrong

| Message or problem | What to do |
|---|---|
| *Nothing found for that. Try other words, or ask us.* | Use shorter key words, or click **ask us** to contact us. |
| *The full page did not load here.* | Follow the link to read the page on the docs site. |
| A result says *Needs a free account.* | You're a guest and that tool runs on your own streams. Create a free account. |
| The assistant can't reach your streams | Check the credentials in its environment file and that the API key belongs to your organisation. |

> [!TIP]
> **Try it in the Builder Hub:** open **AI Tools › AI Skills** to add the skills, or ask the question box where to find a tool. [Start for Free](https://builder.nanocosmos.net)

## Next steps

- [All Agent Skills on GitHub](https://github.com/nanocosmos/nanocosmos-skills)
- [APIs & SDKs overview](#/api/overview): API keys and access tokens
- [Stream from your own encoder and embed the player](#/gs/first-stream)
- [Builder Hub](#/tools/builder-hub)
