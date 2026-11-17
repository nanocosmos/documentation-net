---
id: gs/welcome
title: Welcome to the nanocosmos docs
description: What the nanocosmos platform is, how these docs are organised, and where to start for your role.
updated: 2026-11-17
---

nanocosmos is a real-time video platform: you send in a live stream, and it reaches every viewer worldwide with ultra-low latency, protected, measured and ready to brand. These docs show you how to build with it, from your first stream to a full integration.

## One platform, two cores

The nanocosmos platform (formerly nanoStream Cloud) is built around two cores, always in this order:

| Core | What it does |
|---|---|
| **nanoStream** | The streaming core. Ingest (RTMP, SRT, WebRTC/WHIP), live transcoding and Adaptive Bitrate Streaming (ABR), global delivery with the nanoStream Player (MOQ (Media over QUIC) first, H5Live as fallback), security, nanoStream Analytics, and experience features such as AI Live Captions, On-Demand Recording, Multi-Camera and Live replay. |
| **nanoStudio** | The production core. Cloud tools that shape your stream before nanoStream delivers it. Today that is nanoStudio Chroma: one green-screen feed in, a branded output for every brand out. |

You work with the platform in three ways: the [Builder Hub](#/tools/builder-hub) to try and build hands-on, the [nanoStream Dashboard](#/tools/dashboard) for full account and stream configuration, and the [APIs](#/api/overview) for automation. [Which one to use](#/tools/which-tool) explains the split.

::video[nanocosmos platform tour: real-time video streaming & cloud production](https://www.youtube.com/watch?v=Ykp62ryHEqA)

## Start here: pick your path

### I'm new to nanocosmos

1. Read [How the platform works](#/gs/how-it-works) (five minutes).
2. Go live in the browser with the [Quickstart](#/gs/quickstart). You can start as a guest, no account needed.
3. Create a free account: every feature, 50 GB of traffic free every month, no credit card. See [Free account, packages & limits](#/gs/account).

### I'm a developer integrating nanocosmos

1. [Stream from your own encoder and embed the player](#/gs/first-stream): the full path from stream to web page.
2. [Key concepts & glossary](#/gs/concepts): stream names, stream groups, ingest vs playout names, tokens.
3. [APIs & SDKs overview](#/api/overview), then the [nanoStream REST API](#/api/rest) and [nanoStream Player](#/player/overview).
4. Working with an AI assistant? [Build with AI](#/ai/overview) shows how to add our Agent Skills to it.

### I run live events or studios

1. [Builder Hub](#/tools/builder-hub): every tool in one place, with demos on sample content.
2. [RTMP ingest & encoder settings](#/ingest/encoders) for OBS, vMix, Wirecast and hardware encoders.
3. [nanoStudio Chroma: getting started](#/studio/chroma-start) for branded outputs, and [Multi-Camera](#/exp/multi-camera) for switching angles.
4. [nanoStream Analytics overview](#/analytics/overview) to watch your audience and stream health.

### I'm an existing customer

1. Sign in to the [Builder Hub](https://builder.nanocosmos.net) with your nanoStream Dashboard email and password. Your dashboard stays as it is; the hub runs side by side with it.
2. [What changed in the docs](#/help/docs-changes): old URLs mapped to new pages, and renamed products.
3. [Organisation, users & roles](#/tools/users-roles) and [Builder Hub, Dashboard or API](#/tools/which-tool).

## What's in these docs

The docs separate **what the platform does** (nanoStream and nanoStudio) from **how you use it** (Builder Hub & Dashboard, APIs & SDKs). Each feature is described once, on its own page. Its **Set it up** section has a tab for each way in: Builder Hub, Dashboard or API. Pick one and the docs remember your choice on every page.

| Section | What you find there |
|---|---|
| **Get started** | This page, how the platform works, the quickstart, your first stream from an encoder, concepts and your account. |
| **nanoStream › Ingest** | Getting video in: [protocols and endpoints](#/ingest/overview), encoders, SRT, WebRTC/WHIP, the nanoStream Webcaster, ingest security. |
| **nanoStream › Process** | [Adaptive Bitrate Streaming](#/process/abr), stream groups, [Live Processing](#/process/live-processing), restreaming, tags. |
| **nanoStream › Deliver & play** | [Playback technologies](#/play/technologies), [latency](#/play/latency), [embedding the player](#/play/embed), global delivery. |
| **nanoStream › Protect & measure** | [Security overview](#/protect/overview), playback tokens, token revocation, nanoStream Guardian, best practices; [nanoStream Analytics](#/analytics/overview), metrics, alerts. |
| **nanoStream › Experience** | [AI Live Captions](#/exp/captions), On-Demand Recording, Multi-Camera, Live replay, Multi-Player. |
| **nanoStudio** | [nanoStudio overview](#/studio/overview) and nanoStudio Chroma, from setup to API. |
| **Builder Hub & Dashboard** | The [Builder Hub](#/tools/builder-hub) (accounts, Instant Live Stream, Go Live Workflow, Video upload, Demos), the [nanoStream Dashboard](#/tools/dashboard), [organisation, users & roles](#/tools/users-roles), and [which to use when](#/tools/which-tool). |
| **APIs & SDKs** | [REST API](#/api/rest), webhooks, Real-Time API, Analytics API, [nanoStream Player](#/player/overview), [nanoStream Webcaster](#/webcaster/overview), and [Build with AI](#/ai/overview) with your own AI assistant: [Agent Skills](#/ai/agent-skills) and [docs for AI assistants](#/ai/docs-for-ai) (`llms.txt`). AI is optional: every tool works without it. |
| **Help** | [FAQ](#/help/faq), [troubleshooting](#/help/troubleshooting), network diagnostics, [support](#/help/support), release notes, legacy docs. |

## Docs for AI assistants

These docs are also published in a form AI assistants read directly (`llms.txt`); see [Docs for AI assistants](#/ai/docs-for-ai). Our Agent Skills teach your own assistant, such as Claude Code, Cursor, Copilot or Codex, how the platform works; see [Agent Skills](#/ai/agent-skills).

## Need a hand?

Stuck, or planning something bigger? [Get Free Streaming Advice](https://www.nanocosmos.net/contact/) from our team, or open a ticket as described in [Get support](#/help/support).

> [!TIP]
> **Try it in the Builder Hub:** go live from your browser in under a minute, as a guest or with a free account. [Start for Free](https://builder.nanocosmos.net)

## Next steps

- [How the platform works](#/gs/how-it-works)
- [Quickstart: live in 5 minutes](#/gs/quickstart)
- [Stream from your own encoder and embed the player](#/gs/first-stream)
