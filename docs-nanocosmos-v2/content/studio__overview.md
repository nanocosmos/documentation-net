---
id: studio/overview
title: nanoStudio overview
description: What nanoStudio and nanoStudio Chroma do, how they connect to nanoStream, how to get access and where to start.
updated: 2026-11-17
---

nanoStudio is the production core of the nanocosmos platform: it shapes your video in the cloud before nanoStream delivers it. You send one feed, nanoStudio changes what your viewers see, and the result goes out as regular nanoStream streams with the same ultra-low latency as every other live stream. You need no extra hardware or software on set.

nanoStudio uses your existing nanocosmos account. You sign in with the same API key or Dashboard login, and your streams, ingest settings and players stay the same.

## nanoStudio Chroma

nanoStudio Chroma is the first nanoStudio tool. It replaces a green or blue screen with a new background, live, in the cloud, and produces several branded outputs from one camera feed:

- You send **one** green-screen feed (the **ingest**) from your encoder.
- nanoStudio keys out the screen server-side and composites the presenter over a background.
- Each **output** (also called a target or brand) gets its own background, optional logo overlay, tags and Adaptive Bitrate Streaming (ABR) renditions. One branded look is sometimes called a **skin**.
- You can add outputs while you grow. The default setup supports up to 15 outputs per ingest; more are possible on request.

So one presenter or one live dealer table can appear in several differently branded studios at the same time, for example one per operator or partner.

![nanoStudio Chroma workflow: a live dealer filmed in front of a green screen is sent once, keyed in the cloud and delivered as three outputs, each in a different branded studio](https://www.nanocosmos.net/wp-content/uploads/2026/06/Chroma-workflow-v2_light-bg.png "One green-screen feed in, one branded output per brand out, all keyed in the cloud.")

What you can do:

- Key in the cloud: viewers and studio need no plugin, local keying hardware or extra processing.
- Set up and tune in the browser, with **Autotune** to find the key colour and starting values.
- Use MP4, PNG or JPG backgrounds, or another live stream, plus a PNG overlay per output.
- Change the key, despill, EQ and overlay position on a running stream in real time.
- Change backgrounds, overlays, tags and renditions on a running setup.
- Automate everything through the [nanoStudio Chroma API](#/studio/chroma-api).

## How nanoStudio connects to nanoStream

Every ingest and every output of a chroma setup is a regular nanoStream stream. That means:

- Outputs show up in the [nanoStream Dashboard](#/tools/dashboard) and the [nanoStream REST API](#/api/rest) like any other stream.
- Viewers play an output with the [nanoStream Player](#/player/overview). You embed it the same way as any stream (see [Embed the player](#/play/embed)).
- [Playback tokens](#/protect/tokens) and [nanoStream Guardian](#/protect/guardian) work per output, so each operator only gets access to their own brand and you can revoke one without touching the others.
- [nanoStream Analytics](#/analytics/overview) measures each output separately.
- Your shared green-screen ingest is never exposed to viewers.

> [!NOTE]
> Multi-Camera switching and On-Demand Recording are nanoStream features, not part of nanoStudio. See [Multi-Camera](#/exp/multi-camera) and [On-Demand Recording](#/exp/recording).

## Where you work with nanoStudio Chroma

| Where | Best for |
|---|---|
| [Builder Hub](https://builder.nanocosmos.net), **Build › Multi-Brand** | The easiest start. **Set up chroma key** opens the setup tool already signed in; **Watch branded outputs** plays the green-screen input and every output side by side. |
| Chroma Setup Tuner, [chromakey.nanocosmos.net/chroma-setup-tuner.html](https://chromakey.nanocosmos.net/chroma-setup-tuner.html) | The same setup tool as a standalone page. A [guided version](https://chromakey.nanocosmos.net/chroma-setup-tuner-steps.html) shows it as four numbered steps. |
| [nanoStudio Chroma API](#/studio/chroma-api) | Scripting setups, adding or removing brands, tuning from your own backend. |

There is no Dashboard setting for nanoStudio Chroma, but its streams show up in the Dashboard like any other. [Getting started](#/studio/chroma-start) has the steps for the Builder Hub and the API side by side.

## Get access

- **Free account:** a free account includes nanoStudio, so you can build a chroma setup on your own streams in the Builder Hub. As a guest you can try both Multi-Brand tools on our sample content.
- **Production account:** nanoStudio is enabled per organisation. If it isn't on yours, the Builder Hub shows **nanoStudio is not on your account yet.** with an **Upgrade** button, which opens an email to sales. You can also write to [sales@nanocosmos.net](mailto:sales@nanocosmos.net).

For prices, see https://www.nanocosmos.net/pricing/.

<!-- VERIFY: Old nanoStudio overview (Oct 2026) says nanoStudio must be enabled by sales for every organisation; the Builder Hub chroma page (Nov 2026) says a free account includes nanoStudio. Wrote both: free account includes it, production accounts are enabled per organisation. -->

## How to read these docs

Work through the nanoStudio Chroma pages in this order:

1. [Getting started](#/studio/chroma-start): sign in, upload backgrounds, create the streams, connect your encoder and go live.
2. [Tune the key](#/studio/chroma-tuning): what every key control does and how to push settings to the live stream.
3. [Branded outputs](#/studio/chroma-outputs): backgrounds, overlays, tags and renditions per output, and how to deliver each output to viewers.
4. [nanoStudio Chroma API](#/studio/chroma-api): the same workflow as API calls.
5. [Troubleshooting](#/studio/chroma-troubleshooting): fixes for common key and output problems.

## Next steps

- [nanoStudio Chroma: getting started](#/studio/chroma-start)
- [How the platform works](#/gs/how-it-works)
- [Build with AI](#/gs/build-with-ai): the nanoStudio Agent Skill covers Chroma setup and automation.

> [!TIP]
> **Try it in the Builder Hub:** open **Build › Multi-Brand › Set up chroma key**, or watch the Multi-Branding for Live Dealers demo first. [Start for Free](https://builder.nanocosmos.net)
