---
id: gs/concepts
title: Key concepts & glossary
description: The terms you meet everywhere in nanocosmos - streams, stream names and IDs, stream groups, ingest vs playout names, states, keys and tokens.
updated: 2026-11-17
---

A handful of terms come up on almost every page of these docs. This page explains the core ones first, then lists the rest as a glossary you can come back to.

## Organisation

Everything you create belongs to an **organisation**: your company's account on the platform. Users, streams, tags, API keys, settings and enabled features are all per organisation. Each organisation has a short **organisation hash**, which is the first part of every stream name. Users join an organisation with a role; see [Organisation, users & roles](#/tools/users-roles).

## Stream

A **stream** is one live channel: one input from your encoder, delivered to any number of viewers. You create it once (in the Builder Hub, the nanoStream Dashboard or the REST API) and can go live on it as often as you like. Each stream has:

| Identifier | Looks like | Used for |
|---|---|---|
| Stream name | `XXXXX-YYYYY` (organisation hash, dash, stream part) | Your encoder (as stream key) and the player |
| Stream ID | A UUID, for example `1dec3bbc-758b-4879-a202-7ae877d511ba` | The REST API, the Dashboard URL, the player's `group.id` |

Stream names and IDs are case-sensitive.

### Ingest name and playout name

A stream record carries a name for each direction:

- The **ingest stream name** (with the ingest URL) is what your encoder sends to. The Builder Hub calls it the **Stream key**.
- The **playout stream name** is what the player plays. In the REST API it is `playout.h5live[0].rtmp.streamname`.

They are often the same string, but not always, so always give the player the playout name. The code snippets in the Builder Hub and the Dashboard do this for you.

### Stream states

| State | Meaning |
|---|---|
| `created` | The stream exists but has never been live. |
| `live` | The stream is receiving video and playing right now. |
| `ended` | The stream was live and isn't anymore. You can go live on it again. |
| `locked` | The stream has been stopped and locked; it accepts no ingest until it is unlocked. |
| `deleted` | The stream has been deleted. It no longer appears in the regular stream list; the Dashboard's state filter can still show it. |

Only `nanoAdmin` can stop, lock, unlock or delete streams. See [nanoStream REST API](#/api/rest) for states in the API.

## Stream group

When a stream uses **Adaptive Bitrate Streaming (ABR)**, the platform creates extra qualities from your input with **live transcoding**. The original (the **passthrough**) and each transcoded quality are streams of their own, and together they form a **stream group**, identified by the stream group ID. The player plays the group and switches between its qualities to match each viewer's connection. See [Adaptive Bitrate Streaming](#/process/abr) and [Stream groups](#/process/stream-groups).

A **transcoding profile** defines one extra quality: resolution, bitrate and frame rate.

## Ingest and playback

- **Ingest** is the way in: your encoder sends the stream over RTMP, RTMPS, SRT or WebRTC/WHIP. See [Ingest overview](#/ingest/overview).
- **Playback** is the way out: the nanoStream Player plays the stream in the browser over **MOQ (Media over QUIC)**, with **H5Live** as fallback. See [Playback technologies](#/play/technologies).
- **Latency** is the delay from camera to screen. nanocosmos delivers ultra-low latency; the player's **latency control mode** (`classic`, `balancedadaptive`, `fastadaptive`) decides how tightly it holds the live edge. See [Latency](#/play/latency).

## Keys and tokens

These are easy to mix up. They do different jobs:

| Credential | What it does | Who gets it | Where it belongs |
|---|---|---|---|
| **API key** | Full access to your organisation through the REST API | `nanoAdmin` only | Your server, never a web page |
| **Access token** (API token) | API access with a scope and an expiry, instead of the API key. Sent as `x-bintu-token` (REST API) or `x-access-token` (Analytics API). | Every role, for its own permissions | Your server, scripts, CI |
| **Player key** | Read-only stream discovery for players | Every role | Can be used in players |
| **Playback token** | A signed JWT that lets a player watch for a limited time when secure playback is on | Created by your server or in the Builder Hub | The viewer's player |

See [APIs & SDKs overview](#/api/overview) and [Playback tokens](#/protect/tokens).

## Glossary

| Term | Meaning |
|---|---|
| ABR | Adaptive Bitrate Streaming: one input, several qualities, the player picks per viewer. See [ABR](#/process/abr). |
| Agent Skills | Packages that teach AI assistants the nanocosmos platform. See [Build with AI](#/gs/build-with-ai). |
| AI Live Captions | Real-time captions and translations from speech. See [AI Live Captions](#/exp/captions). |
| Builder Hub | builder.nanocosmos.net, the hands-on home of every tool. See [Builder Hub](#/tools/builder-hub). |
| Guest | Using the Builder Hub without an account; streams run on a shared demo account. |
| Guardian | nanoStream Guardian: blocks viewers by IP, referrer or region. See [Guardian](#/protect/guardian). |
| H5Live | The nanocosmos playback technology over WebSocket/HTTP, used as fallback to MOQ. |
| Ingest channel | One stream live at the same time. Packages include a number of them. |
| Instant Live Stream | The Builder Hub tool to go live from the browser or an encoder in a minute. See [Quickstart](#/gs/quickstart). |
| Keyframe interval (GOP) | Time between full frames in your encoder; 2 seconds recommended. See [Encoder settings](#/ingest/encoders). |
| Live Processing | Recording, live replay, thumbnails and motion clips per stream. See [Live Processing](#/process/live-processing). |
| Live replay | Viewers rewind a live stream and jump back to live. See [Live replay](#/exp/replay). |
| MOQ | Media over QUIC, the primary playback transport. |
| Multi-Camera | Several camera angles of one event, switched live on one pipeline. See [Multi-Camera](#/exp/multi-camera). |
| nanoStream Dashboard | dashboard.nanostream.cloud, the full console. See [Dashboard](#/tools/dashboard). |
| nanoStream Player | The browser player (JavaScript class `NanoPlayer`). See [Player](#/player/overview). |
| nanoStream Webcaster | Browser-based live encoder over WebRTC. See [Webcaster](#/webcaster/overview). |
| nanoStudio Chroma | Cloud chroma key with a branded output per brand. See [nanoStudio](#/studio/overview). |
| On-Demand Recording | Start and stop recordings of a live session, played back on demand. See [On-Demand Recording](#/exp/recording). |
| Peak viewers | The most viewers watching at the same moment in a period, not the total. |
| Push URL | A destination the platform forwards (restreams) your stream to. See [Restream](#/process/restream). |
| REST API | The nanoStream REST API, also called the bintu API; hostnames and headers keep the bintu name. See [REST API](#/api/rest). |
| Secure playback | Organisation setting that requires a playback token to watch. |
| Tag | A label on a stream for organising and filtering. See [Tags](#/process/tags). |
| Traffic | Data delivered to viewers plus data ingested, counted per month. |
| Webhook | An HTTP call from the platform to your server when a stream event happens. See [Webhooks](#/api/webhooks). |

## Next steps

- [Stream from your own encoder and embed the player](#/gs/first-stream)
- [How the platform works](#/gs/how-it-works)
- [Organisation, users & roles](#/tools/users-roles)
