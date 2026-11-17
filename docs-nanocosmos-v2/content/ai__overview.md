---
id: ai/overview
title: Build with AI
description: Use your own AI assistant with our Agent Skills and these docs to build, fix and check your streams. Optional: every tool works without AI.
updated: 2026-11-17
---

You can build, fix and check your streams by asking your own AI assistant in plain words. Our **Agent Skills** teach assistants such as Claude Code, Cursor, Copilot, Codex, ChatGPT and Windsurf how the nanocosmos platform works, and these docs are published in a form AI assistants read directly. AI is an extra way in: every tool works without it.

Prefer clicking? Every tool works without AI too.

## What it is

Building with AI on nanocosmos has three parts, and you bring the first one:

| Part | What it is | Where |
|---|---|---|
| **Your own AI assistant** | Claude Code, Cursor, Copilot, Codex, ChatGPT, Windsurf or any other assistant that reads the open Agent Skills format | On your computer or in your editor |
| **Our Agent Skills** | Packages of instructions, references and scripts that teach your assistant how to create streams, write player pages, read your numbers and diagnose problems, using your own credentials | [Agent Skills](#/ai/agent-skills) |
| **Docs for AI** | These docs as plain text (`llms.txt`, `llms-full.txt`) that your assistant reads instead of crawling the HTML pages | [Docs for AI assistants](#/ai/docs-for-ai) |

## What it is not

- **There is no AI inside the Builder Hub or the nanoStream Dashboard.** Every tool in both works by clicking. AI is optional.
- The Builder Hub entry page asks *What do you want to build with real-time video?* What you type there is matched to one of the hub's pre-set use-case profiles, the industry experiences (iGaming & Live Casinos, Horse Racing, Live Auctions, Corporate Events, Public Safety, Educational Services & Training), and the hub suggests the tools for it. That's word matching against fixed profiles, not AI. See [Builder Hub](#/tools/builder-hub).
- **AI Tools** at the bottom of the hub menu holds two things, neither of them an AI:
  - **AI Skills**: a page with our Agent Skills and the instructions to add them to *your own* assistant. See [Agent Skills](#/ai/agent-skills).
  - **The question box** (*How do I…, where is…*): finds the hub tool or docs page for what you type. It matches your key words against the hub's list of tools and searches the docs, so short questions with the key words work best.

### Use the question box

1. Click the box under **AI Tools** and type a few words, for example *record a stream* or *why does my stream buffer*.
2. Results appear as you type. For a tool or a place in the hub (*live wall*, *packages*), you get the matching hub tools. For a how-to or why question, you get up to three pages **From the docs**, plus the best hub tool **In the hub** when one fits.
3. Click a result. A docs page opens inside the hub, with the tool that does what it describes beside it (**Try it in the hub**) and **More from the docs**. **Open in the docs ↗** opens it on the docs site.

Release notes and changelogs only show when you ask for them, for example *changelog*.

## Which assistants work

The skills use the open Agent Skills format. They work with Claude Code, Cursor, Copilot, Codex, ChatGPT, Windsurf and any other assistant that reads Agent Skills. Claude Code can also install them as one plugin. See [Agent Skills](#/ai/agent-skills) for every way to add them.

## The skills

| Skill | What it covers | Try asking | What you get | Made for |
|---|---|---|---|---|
| **nanoStream Development** | Ingest with OBS or ffmpeg (RTMP, SRT), every way to play a stream, nanoStream Player setups, secure playback with tokens, Adaptive Bitrate Streaming | "Build me a player page for my stream." | Streams, encoder settings and player pages, written for your own streams | Developers and integrators |
| **nanoStream Diagnostics** | Troubleshoot your own streams: is it really live, keyframe intervals, token checks, plus guides for ingest, playback, quality, latency, captions and recording | "Why does my stream take five seconds to start?" | A diagnosis of your stream and what to change | Anyone running streams, with your API key |
| **nanoStream Analytics** | Ask your own nanoStream Analytics: buffering, latency, startup time, playback errors by country or browser, usage. Read-only. | "What was our buffering last night, per country?" | Your own numbers, read-only | Anyone with an Analytics dashboard account |
| **nanoStudio** | nanoStudio Chroma: server-side chroma key and branded outputs, one green-screen feed in, a branded stream out per brand | "Set up three branded outputs from one green-screen feed." | Branded outputs set up from one green-screen feed | Producers and operators |
| **Dark Neutral Studio** | A design system (colours, CSS, layout, status styles) for broadcast and video tool pages that match the nanoStream Player pages | "Style my stream monitoring page like the nanoStream Player pages." | Pages in the same look as the nanoStream Player pages | Frontend developers |

All skills: [github.com/nanocosmos/nanocosmos-skills](https://github.com/nanocosmos/nanocosmos-skills).

## Credentials, in short

The skills run in your assistant with your own credentials, so to use them on your own streams you need a free account or your existing login. They read credentials from environment variables or an environment file, never from the chat: an API key (`BINTU_API_KEY`) or, for Analytics, an expiring access token (`NANO_API_TOKEN`) or your Analytics login. Details are in [Give the skills your credentials safely](#/ai/agent-skills#give-the-skills-your-credentials-safely).

> [!WARNING]
> Never paste an API key, password or token into the chat with your assistant. Prefer an expiring access token over the API key where the skill supports one.

## What can go wrong

| Message or problem | What to do |
|---|---|
| *Nothing found for that. Try other words, or ask us.* (question box) | Use shorter key words, or click **ask us** to contact us. |
| *The full page did not load here.* | Follow the link to read the page on the docs site. |
| A result says *Needs a free account.* | You're a guest and that tool runs on your own streams. Create a free account. |
| The assistant can't reach your streams | Check its credentials. See [Agent Skills › What can go wrong](#/ai/agent-skills#what-can-go-wrong). |

> [!TIP]
> **Try it in the Builder Hub:** open **AI Tools › AI Skills** to add the skills, or ask the question box where to find a tool. [Start for Free](https://builder.nanocosmos.net)

## Next steps

- [Agent Skills](#/ai/agent-skills): add the skills to your assistant and use them
- [Docs for AI assistants](#/ai/docs-for-ai): `llms.txt` and `llms-full.txt`
- [APIs & SDKs overview](#/api/overview): API keys and access tokens
- [Builder Hub](#/tools/builder-hub)
