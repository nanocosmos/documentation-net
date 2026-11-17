---
id: tools/which-tool
title: "Builder Hub, Dashboard or API: which to use"
description: A task-by-task table of where to do what in nanocosmos - the Builder Hub, the nanoStream Dashboard or the APIs - and what still needs the Dashboard.
updated: 2026-11-17
---

nanocosmos gives you three ways to work with the same organisation and the same streams: the Builder Hub, the nanoStream Dashboard and the APIs. A stream created in one shows up in the others. This page tells you which one to open for each task.

## The short answer

| Use | When | Who |
|---|---|---|
| [Builder Hub](#/tools/builder-hub) (builder.nanocosmos.net) | You want to try, build and go live hands-on, with guided tools and demos. New accounts start here. | Everyone |
| [nanoStream Dashboard](#/tools/dashboard) (dashboard.nanostream.cloud) | You need full configuration: organisation and users, API keys, every stream setting, Live Processing, push URLs, webhooks. | Account admins, operators |
| [APIs](#/api/overview) | You automate: your backend creates streams, tokens and recordings, or reads metrics. | Developers |

The Dashboard isn't going away; the Builder Hub runs side by side with it, on the same login.

Working with an AI assistant? Neither the Builder Hub nor the Dashboard has AI inside; every tool works by clicking. If you want to, you can add our Agent Skills to your own assistant, which then uses the APIs for you. See [Build with AI](#/ai/overview).

## Task by task

✓ = do it here. — = not available here.

| Task | Builder Hub | nanoStream Dashboard | API |
|---|---|---|---|
| Create a free account | ✓ **Start For Free** | — | — |
| Sign in as an existing customer | ✓ | ✓ | — |
| Go live from the browser | ✓ Instant Live Stream | ✓ nanoStream Webcaster | ✓ [Webcaster SDK](#/webcaster/overview) |
| Create a stream | ✓ Home › **New stream** | ✓ Create stream | ✓ [REST API](#/api/rest) |
| Get ingest URL and stream name | ✓ Stream card on Home | ✓ Stream overview | ✓ REST API |
| Embed the player (code snippet) | Embed code for Instant Live Stream streams | ✓ **Code Snippets** tab | ✓ [Player](#/player/overview), from the playout name |
| Adaptive Bitrate Streaming | ✓ Set up Adaptive Bitrate | ✓ Transcoding profiles | ✓ REST API |
| Live Processing (thumbnails, motion clips, recording, live replay) | Replay on/off in Instant Live Stream | ✓ Full configuration | ✓ REST API |
| On-Demand Recording (start/stop per session) | ✓ Record on demand | — | ✓ [Real-Time API](#/api/realtime) |
| AI Live Captions & translations | ✓ AI Captions/Translations | ✓ Live Captions | ✓ [Captions API](#/exp/captions-api) |
| Multi-Camera switching | ✓ Set up multi-camera | — | ✓ [Real-Time API](#/api/realtime) |
| nanoStudio Chroma (branded outputs) | ✓ Set up chroma key, Watch branded outputs | — | ✓ [nanoStudio Chroma API](#/studio/chroma-api) |
| Upload a video file for on-demand playout | ✓ Upload video | — | — |
| Push URL (restream to another platform) | — | ✓ Stream overview | ✓ [Restream](#/process/restream) |
| Timecode, Visual Enhancements (overlay, delay) | — | ✓ | See [Tags & metadata](#/process/tags) |
| Playback tokens | ✓ Manage tokens | ✓ Token Settings | ✓ [Playback tokens](#/protect/tokens) |
| Access tokens for the APIs | ✓ Manage tokens | — | ✓ [APIs overview](#/api/overview) |
| Token revocation | Demo only | — | ✓ [Revocation](#/protect/revocation) |
| Guardian: block IPs, referrers, regions | Demo only | — | ✓ Guardian API, and in the [Analytics dashboard](#/protect/guardian) |
| Viewer and quality analytics | ✓ View analytics | Usage breakdown and alerts | ✓ [Analytics API](#/api/analytics) |
| Watch all live streams at once | ✓ Live wall | — | — |
| Organisation users: invite, change roles, remove | Read-only list | ✓ User Management | ✓ [REST API](#/tools/users-roles) |
| Organisation API key | — | ✓ Organisation › API Access | — |
| Webhook endpoint | — | ✓ Organisation › Webhook Config | See [Webhooks](#/api/webhooks) |
| VOD public accessibility | — | ✓ Organisation | — |
| See which features your organisation has | ✓ Account menu | ✓ Enabled Packages | ✓ REST API |
| Book a package | ✓ Pricing › Packages | — | — |
| Open a support ticket | ✓ Contact | — | — |

<!-- VERIFY: rows marked "—" for the API (Timecode/Visual Enhancements, webhooks, VOD accessibility, API key) mean "not found in the sources", not "confirmed impossible". The brief lists Guardian under the Dashboard, but the Guardian docs place it in the nanoStream Analytics dashboard (metrics.nanostream.cloud, Breakdown tab) and the Guardian API, not in the nanoStream Dashboard. Confirm both with the product team. -->

## What still needs the Dashboard

Some settings have no Builder Hub tool yet. Open the [nanoStream Dashboard](#/tools/dashboard) (or the API) for:

- **Organisation and users**: inviting users, changing roles, resetting tokens, removing users. See [Organisation, users & roles](#/tools/users-roles).
- **API key**: reading the organisation's API key (`nanoAdmin` only).
- **Live Processing configuration**: thumbnails, motion clips, full-stream recording and live replay settings per stream and per quality.
- **Push URLs**: restreaming to YouTube, Facebook and other platforms.
- **Webhooks**: the endpoint that receives stream events.
- **Timecode and Visual Enhancements**: timecode injection, overlay watermarks and delayed streams.
- **Stream management actions**: stop and lock, unlock, delete (`nanoAdmin`).
- **VOD settings**: VOD public accessibility, and recordings per session.

**nanoStream Guardian** isn't in the nanoStream Dashboard: you block IPs, referrers and regions in the nanoStream Analytics dashboard or with the Guardian API. See [nanoStream Guardian](#/protect/guardian).

## When to use the API

Use the APIs when the work repeats or belongs in your product:

- your platform creates a stream per event, table or room
- your backend issues a playback token per viewer
- your system starts and stops recordings, or switches cameras, on its own events
- your monitoring reads viewer and quality numbers

Start with the [APIs & SDKs overview](#/api/overview). The nanoStream REST API is also called the bintu API; its hostnames (`bintu.nanocosmos.de`) and headers (`x-bintu-apikey`, `x-bintu-token`) keep the bintu name. Prefer an expiring access token over the API key for services.

> [!TIP]
> **Try it in the Builder Hub:** most tasks above have a guided tool, on your own streams or on sample content. [Start for Free](https://builder.nanocosmos.net)

## Next steps

- [Builder Hub](#/tools/builder-hub)
- [nanoStream Dashboard](#/tools/dashboard)
- [APIs & SDKs overview](#/api/overview)
