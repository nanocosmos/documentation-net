---
id: nanostudio_overview
title: nanoStudio Overview
sidebar_label: Overview
description: nanoStudio adds real-time production tools to nanoStream Cloud, starting with server-side chroma key for multi-branded live streams.
---

import ThemedImage from '@theme/ThemedImage';

# nanoStudio Overview

**nanoStudio** is the set of real-time production tools that works on top of [nanoStream Cloud](../cloud/cloud_overview). It changes what your viewers see without extra hardware or software on set. The work happens in the cloud pipeline, and the result is delivered with the same **ultra-low latency** as every nanoStream live stream.

nanoStudio uses your existing nanoStream account. You sign in with the same API key or Dashboard login, and your streams, ingest URLs and players stay the same.

<ThemedImage
  alt="Chroma Key workflow: a green-screen feed goes to nanoStream Cloud, nanoStudio Chroma keys it in the cloud, and multiple branded outputs go to viewers"
  sources={{
    light: require('../assets/nanostudio/diagrams/nanostudio-chroma-workflow-light.webp').default,
    dark: require('../assets/nanostudio/diagrams/nanostudio-chroma-workflow-dark.webp').default,
  }}
/>

_One camera feed in, multiple branded outputs out._


:::tip New to nanoStream?
Create a free account in the [nanoStream Cloud Dashboard](https://dashboard.nanostream.cloud/signup), then follow [Getting Started](../cloud/cloud_getting_started) to send your first live stream. Every nanoStudio tool starts from a running stream.
:::

## Chroma Key

Replace a green or blue screen with any background **in the cloud**, live. **One camera feed, multiple outputs**, and you can keep adding outputs as you scale. Each output has its own background, logo overlay, tags and adaptive bitrate (ABR) ladder, so one presenter can appear in several branded studios at the same time.

- Keying runs server-side in the nanoStream pipeline, so viewers need no extra processing
- Browser-based setup and tuning tool with Autotune
- Per-output backgrounds (MP4, PNG, JPG or another live stream) and PNG overlays
- Tune the key, despill, EQ and overlay position in real time while you're live
- Change backgrounds, overlays and tags on a running stream

**Get started:** [Chroma Key: Getting Started](chroma_key_getting_started)

:::info Looking for multi-camera switching or on-demand recording?
These are part of the [nanoStream Real-Time API](../realtime-api/realtime_api_introduction). See [Multi-Camera Switching](../realtime-api/realtime_api_switching) and [On-Demand Recording](../realtime-api/realtime_api_recording).
:::

## How to get access

nanoStudio is available on every account during a promotional period, including free accounts. This may change in the future. For larger setups, contact our sales team through the [contact form](https://www.nanocosmos.de/contact) or by email to sales(at)nanocosmos.de.

## Resources

- [Chroma Setup Tuner](https://chromakey.nanocosmos.net/chroma-setup-tuner.html): set up and tune chroma key
- [Builder Hub: Chroma Key and Branded Outputs](../builder-hub/builder_hub_chroma_key): set up chroma key and watch every branded output in the Builder Hub
- [nanoStream Real-Time API](../realtime-api/realtime_api_introduction): on-demand recording and multi-camera switching
- [bintu API](../cloud/bintu_api): create and manage streams programmatically
- [Support](../cloud/support)
