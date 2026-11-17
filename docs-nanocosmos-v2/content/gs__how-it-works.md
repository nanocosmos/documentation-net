---
id: gs/how-it-works
title: How the platform works
description: The path of a live stream through nanocosmos, from ingest to playback, and where the Builder Hub, Dashboard and APIs fit in.
updated: 2026-11-17
---

Every live stream on nanocosmos follows the same path: you send it in, the platform processes it and delivers it to your viewers' players, protects it on the way and measures how it plays. On top of that path you add the features your viewers see, such as captions, recordings and camera switching. This page walks it once, so the rest of the docs fall into place.

![The nanocosmos platform: one camera feed is produced into several branded versions, then streamed with security, the nanoStream Player and analytics, and delivered to viewers worldwide](https://www.nanocosmos.net/wp-content/uploads/2026/06/nanocosmos_The-Platform-workflow_v2b_Workflow-6-complex.png "[dark] Produce with nanoStudio, stream with nanoStream, engage your viewers: the whole path runs on one platform.")

## The path of a stream

| Stage | What happens | Read more |
|---|---|---|
| 1. Ingest | Your encoder, browser or camera sends the live stream to nanocosmos. | [Ingest overview](#/ingest/overview) |
| 2. Process | The platform creates extra qualities, runs Live Processing jobs or forwards the stream, if you switch that on. | [Adaptive Bitrate Streaming](#/process/abr) |
| 3. Deliver & play | The nanoStream CDN carries the stream worldwide, and the nanoStream Player plays it in the browser. | [Playback technologies](#/play/technologies) |
| 4. Protect & measure | Tokens, Guardian and roles decide who may watch; nanoStream Analytics shows viewers, quality and health, and alerts you. | [Security overview](#/protect/overview), [nanoStream Analytics](#/analytics/overview) |
| 5. Experience | AI Live Captions, On-Demand Recording, Multi-Camera, Live replay and Multi-Player shape what your viewers get. | [AI Live Captions](#/exp/captions) |

nanoStudio, the production core, sits next to this path: nanoStudio Chroma takes one ingested green-screen feed, keys and brands it in the cloud, and hands each branded output back to nanoStream as a stream of its own. See [nanoStudio overview](#/studio/overview).

### 1. Ingest

Everything starts with a **stream**. Each stream has a stream name like `XXXXX-YYYYY` and a unique ID (see [Key concepts](#/gs/concepts)). You send video to the stream with one of these protocols:

| Protocol | Typical source |
|---|---|
| RTMP / RTMPS | OBS, vMix, Wirecast, ffmpeg, hardware encoders |
| SRT | Encoders on unstable or long-distance networks |
| WebRTC / WHIP | The browser (nanoStream Webcaster) and WHIP-capable encoders |

The ingest address routes automatically to the closest available server. Copy the exact ingest URL and stream name for your stream from the Builder Hub, the nanoStream Dashboard or the API; don't build it by hand. See [Ingest overview](#/ingest/overview).

### 2. Process

Processing is optional and per stream:

- **Adaptive Bitrate Streaming (ABR) / live transcoding** creates extra, lighter qualities from your one input, so every viewer gets the best picture their connection carries. The original and its qualities form a **stream group**. See [Adaptive Bitrate Streaming](#/process/abr).
- **Live Processing** runs jobs on the live stream: continuous recording, the files behind live replay, thumbnails and motion clips. See [Live Processing](#/process/live-processing).
- **Restreaming** forwards the stream to another platform with a push URL. See [Restream](#/process/restream).
- **Stream tags and metadata** label streams and carry timecodes or data alongside the video. See [Stream tags & metadata](#/process/tags).

### 3. Deliver & play

The nanoStream CDN delivers your stream worldwide, with ingest and playback routed to the closest available server. Viewers watch it in the **nanoStream Player**, a browser player with no plugins: it plays over **MOQ (Media over QUIC)** where the browser and network support it, and falls back to **H5Live** where they don't. You embed it with an iframe or a few lines of JavaScript. See [Playback technologies](#/play/technologies), [Latency](#/play/latency) and [Embed the player](#/play/embed).

### 4. Protect & measure

**Protect**

- **Playback tokens** (JWT) let only viewers with a valid token watch, and can be revoked. See [Playback tokens](#/protect/tokens).
- **nanoStream Guardian** blocks access by IP address, referrer or region. See [nanoStream Guardian](#/protect/guardian).
- **Ingest security** protects the way in, for example with RTMPS or SRT. See [Ingest security](#/ingest/security).
- **Roles** decide who in your organisation may do what. See [Organisation, users & roles](#/tools/users-roles).

**Measure**

nanoStream Analytics records concurrent viewers, traffic, latency, buffering, startup time, playback errors and ingest health, and sends alerts when something goes wrong. Your numbers are in the Builder Hub, the analytics dashboard and the Analytics API. See [nanoStream Analytics overview](#/analytics/overview).

### 5. Experience

These features change what your viewers get. Each is optional and works on the streams you already have:

- **AI Live Captions** turns speech into captions and translations in real time. See [AI Live Captions](#/exp/captions).
- **On-Demand Recording** records a moment of a live stream on request, for example one game round, and makes the file available right after. See [On-Demand Recording](#/exp/recording).
- **Multi-Camera** groups several camera angles of one event and switches between them live. See [Multi-Camera](#/exp/multi-camera).
- **Live replay** lets viewers rewind a running stream, jump back to live, and keep watching after the event. See [Live replay](#/exp/replay).
- **Multi-Player** plays several streams on one page. See [Multi-Player](#/exp/multi-player).

## Where the tools fit

You can do most things in more than one place. All three work on the same organisation and the same streams.

| Tool | Best for | Who uses it |
|---|---|---|
| [Builder Hub](#/tools/builder-hub) (builder.nanocosmos.net) | Trying and building hands-on: go live, set up ABR, captions, recording, Multi-Camera, nanoStudio Chroma, tokens, analytics, demos | Everyone: guests, free accounts, customers |
| [nanoStream Dashboard](#/tools/dashboard) (dashboard.nanostream.cloud) | Full configuration: organisation and users, API keys, stream settings, Live Processing, push URLs, webhooks | Account admins and operators |
| [APIs](#/api/overview) | Automation: creating streams, tokens, recordings and switching from your own backend | Developers |

New to nanocosmos? Start in the Builder Hub. Existing customers sign in there with their Dashboard login; the Dashboard stays as it is. For the full split, see [Builder Hub, Dashboard or API: which to use](#/tools/which-tool).

> [!TIP]
> **Try it in the Builder Hub:** watch the whole path at once, from your camera to the player, with the latency measured live. [Start for Free](https://builder.nanocosmos.net)

## Next steps

- [Quickstart: live in 5 minutes](#/gs/quickstart)
- [Key concepts & glossary](#/gs/concepts)
- [Stream from your own encoder and embed the player](#/gs/first-stream)
