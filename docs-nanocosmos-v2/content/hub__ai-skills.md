---
id: hub/ai-skills
title: AI Skills and the question box in the Builder Hub
description: Find and add the nanocosmos Agent Skills from AI Tools › AI Skills, and use the Builder Hub question box to find the right tool or docs page.
updated: 2026-11-17
---

**AI Tools**, at the bottom of the Builder Hub menu, has two parts. **AI Skills** lists our Agent Skills, which teach your own AI assistant (Claude Code, Cursor, Copilot, Codex, Windsurf and others) the nanocosmos platform, and shows how to add them. The question box below it (*How do I…, where is…*) finds the hub tool or docs page for what you type. AI is an extra way in: every tool works without it.

## Who can use it

Everyone: guests, free accounts and existing customers. The skills themselves run in your assistant with your own credentials, so to use them on your streams you need a free account or your existing login.

## Add the Agent Skills

1. Open [builder.nanocosmos.net](https://builder.nanocosmos.net) and click **AI Tools › AI Skills**.
2. Pick the skills you need. Each card shows what the skill covers, a question to **Try asking**, who it's **Made for**, and **View on GitHub ↗**.

   | Skill | Made for |
   |---|---|
   | **nanoStream Development** | Developers and integrators |
   | **nanoStream Diagnostics** | Anyone running streams, with your API key |
   | **nanoStream Analytics** | Anyone with an Analytics dashboard account |
   | **nanoStudio** | Producers and operators |
   | **Dark Neutral Studio** (a design system for video tool pages) | Frontend developers |

3. Add them, as shown under **How to add the skills**. For any assistant, run this and pick your assistant:

   ```bash
   npx skills add nanocosmos/nanocosmos-skills -g
   ```

   Or with the GitHub CLI: `gh skill install nanocosmos/nanocosmos-skills`.

   For Claude Code, add the marketplace first, then install the plugin with every skill:

   ```bash
   claude plugin marketplace add nanocosmos/nanocosmos-skills
   claude plugin install nanocosmos@nanocosmos
   ```

   Or copy a skill's folder into your assistant's skills or rules folder by hand.
4. Give the skills your credentials the way their instructions say: an API key or access token in an environment file, never pasted into the chat. You can create an expiring access token in [Manage tokens](#/hub/tokens).
5. Ask in plain words, for example *Is my stream really live, and why does it take five seconds to start?*

**All skills on GitHub ↗** opens the repository at [github.com/nanocosmos/nanocosmos-skills](https://github.com/nanocosmos/nanocosmos-skills).

## Ask the question box

1. Click the box under **AI Tools** (*How do I…, where is…*) and type a few words, for example *record a stream* or *why does my stream buffer*.
2. Results appear as you type:
   - For a tool or a place in the hub (*live wall*, *packages*), you get the matching hub tools.
   - For a how-to or why question, you get up to three pages **From the docs**, plus the best hub tool **In the hub** when one fits.
3. Click a result. A docs page opens inside the hub, with the tool that does what it describes beside it (**Try it in the hub**) and **More from the docs**. **Open in the docs ↗** opens it on the docs site.

The box matches key words against the hub's tools and the docs search, so short questions with the key words work best. Release notes and changelogs only show when you ask for them, for example *changelog*.

## What can go wrong

| Message or problem | What to do |
|---|---|
| *Nothing found for that. Try other words, or ask us.* | Use shorter key words, or click **ask us** to contact us. |
| *The full page did not load here.* | Follow the link to read the page on the docs site. |
| A result says *Needs a free account.* | You're a guest and that tool runs on your own streams. Create a free account. |
| The assistant can't reach your streams | Check the credentials in its environment file and that the API key belongs to your organisation. |

> [!NOTE]
> **Detailed documentation:** [Build with AI](#/gs/build-with-ai) covers every skill, the credentials each one reads, example prompts, and the `llms.txt` files of these docs.

## Next steps

- [APIs & SDKs overview](#/api/overview): API keys and access tokens
- [Demos](#/hub/demos)
- [Builder Hub overview](#/tools/builder-hub)
