---
id: ai/docs-for-ai
title: Docs for AI assistants
description: These docs as plain text for AI assistants, llms.txt and llms-full.txt, and how to give them to your own assistant.
updated: 2026-11-17
---

These docs are available as plain text for AI assistants. Point your own assistant or your tooling at them, and it answers from the current docs instead of guessing or crawling the HTML pages.

## The files

| File | What it holds |
|---|---|
| `https://docs.nanocosmos.net/llms.txt` | An index of every page with a one-line summary |
| `https://docs.nanocosmos.net/llms-full.txt` | The full text of the docs in one file |

They follow the same structure as this site, so the page names in these docs match what the assistant cites.

<!-- VERIFY: llms.txt and llms-full.txt do not exist on docs.nanocosmos.net today (both return 404 on 2026-11-17). They must be generated when the new docs site launches; confirm the final URLs and file names. -->

## Which file to use

- **`llms.txt`** when your assistant can follow links: it reads the index and opens only the pages it needs.
- **`llms-full.txt`** when you want everything in one go, for example to load the docs into a tool that can't follow links. It is large, so it fills more of your assistant's context.

## Give them to your assistant

How you do this depends on your assistant. Common ways:

1. **Paste the URL into the chat.** Many assistants can fetch a web page you give them, for example *Read https://docs.nanocosmos.net/llms.txt, then tell me how to protect my stream with playback tokens.*
2. **Add it as a docs source in your editor.** Editors such as Cursor can index a documentation URL so you can refer to it in later questions. Add `https://docs.nanocosmos.net/llms.txt` there; see your editor's own documentation for where.
3. **Download the file and attach it.** Save `llms-full.txt` and add it to your project, your assistant's rules or your own retrieval tooling.

For the full nanocosmos know-how, including scripts that work on your own streams, add our [Agent Skills](#/ai/agent-skills) as well. The docs tell your assistant what the platform does; the skills let it act on your account.

## What can go wrong

| Problem | What to do |
|---|---|
| The assistant can't open the URL | Not every assistant can fetch web pages. Download the file and attach it instead. |
| Answers miss a page you know exists | Your assistant may have read only the index. Ask it to open that page, or give it `llms-full.txt`. |

## Next steps

- [Build with AI](#/ai/overview)
- [Agent Skills](#/ai/agent-skills)
- [Welcome to the nanocosmos docs](#/gs/welcome)
