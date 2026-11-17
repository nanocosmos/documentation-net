---
id: ingest/webcaster
title: Stream from the browser
description: Go live from a web browser with the nanoStream Webcaster — in the Builder Hub, in the nanoStream Dashboard, or built into your own web page.
updated: 2026-11-17
---

The nanoStream Webcaster turns a browser into a live encoder. Your camera, microphone or screen goes straight to nanoStream over WebRTC, with nothing to install and no plugins. Use it for quick broadcasts, presenters without encoder know-how, or a "go live" button inside your own web app.

## Three ways to use it

| Where | Best for | What you do |
|---|---|---|
| **Builder Hub** | Trying it out in seconds, with or without an account | Open **Instant Live Stream**, choose **This browser**, allow camera and mic, click **Start Streaming** |
| **nanoStream Dashboard** | Going live on a stream of your organisation, with live statistics | Open the Webcaster page of a stream and click **Start Broadcast** |
| **Webcaster SDK** | A branded "go live" experience in your own web app | Add the JavaScript library to your page; see [nanoStream Webcaster: getting started](#/webcaster/overview) |

All three send H.264 video and Opus audio over the same WHIP endpoint described on [WebRTC & WHIP ingest](#/ingest/whip). Viewers watch with the nanoStream Player like any other stream.

## Before you start

- A current version of Chrome, Firefox or Safari on a desktop computer.
- A camera and microphone, or a screen to share. The browser asks for access the first time.
- For the Dashboard and SDK: a stream in your organisation.

## Go live from the Builder Hub

1. Open https://builder.nanocosmos.net and start **Instant Live Stream**. This works as a guest too.
2. Choose **This browser** and click **Allow mic & camera**.
3. Pick your **Camera** and **Microphone** if you have more than one.
4. Click **Start Streaming**. Your stream plays next to the preview, with latency and bitrate measured live.

As a guest, your test streams run on a shared demo account, so anyone with the stream name can watch. A free account gives you your own streams.

## Go live from the nanoStream Dashboard

1. Open the Webcaster at https://dashboard.nanostream.cloud/webcaster, then select or create a stream. You can also open a stream directly: `https://dashboard.nanostream.cloud/webcaster/YOUR-STREAM-ID`.
2. Click the settings button (available while you are not streaming) and choose:
   - **Video source:** camera or screen sharing.
   - **Video quality:** maximum video bitrate, resolution and frame rate.
   - **Audio:** input device and maximum audio bitrate.
3. Click **Start Broadcast** in the toolbar.
4. Use the toolbar to switch camera or audio on and off, stop streaming, or copy the playout link to share.

The statistics panel shows the health of your broadcast while you stream:

| Metric | What it tells you |
|---|---|
| Packet loss | Share of packets lost on the way. High values mean an unstable connection. |
| Round-trip time (RTT) | How long data takes to travel to the server and back |
| Send delay | Delay in sending data; watch it for latency problems |
| Audio / video bitrate, frame rate | What actually leaves your browser, shown as a live chart |

## Build it into your own page

The Webcaster SDK (version 6) is available at https://github.com/nanocosmos/webcaster. A minimal setup creates a client with your stream name, then calls `setup()`, `startPreview()` and `startBroadcast()`:

```js
// Adjust the import path to where you placed the Webcaster library.
import { Webcaster } from './nanostream.webcaster.js';

const client = new Webcaster({
  streamName: 'XXXXX-YYYYY' // your stream name
});

client.setup().then(() => {
  client.startPreview('myPreviewElId'); // id of the preview element on your page
  client.startBroadcast();
});
```
<!-- VERIFY: the source snippet imports from '../../dist/nanostream.webcaster' (TypeScript, relative path inside the repo). Confirm the published file name / module path for the import line. -->

To pass custom parameters to your ingest webhook, URL-encode them into the stream name: `'XXXXX-YYYYY' + encodeURIComponent('?passcode=abc')`. The SDK does not encode them for you.

Device selection, screen sharing, quality settings, reconnect and statistics are covered in [Webcaster guides](#/webcaster/guides); the full API is in [Webcaster API reference](#/webcaster/api).

## What can go wrong

| Message or symptom | What to do |
|---|---|
| Camera and mic are blocked | Allow them for the site (camera icon in the address bar or site settings), then try again |
| No camera or mic found | Connect a camera and microphone, then try again |
| High packet loss or RTT | Move to a wired or more stable connection, or lower the video bitrate in the settings |
| Webhook doesn't receive your parameters | URL-encode them before setting `streamName` |
| Stream can't be published behind a firewall | Allow WebRTC ports, see [WebRTC & WHIP ingest](#/ingest/whip) |

## Next steps

- [nanoStream Webcaster: getting started](#/webcaster/overview)
- [Webcaster guides](#/webcaster/guides)
- [WebRTC & WHIP ingest](#/ingest/whip)
- [Embed the player on your website](#/play/embed)

> [!TIP]
> **Try it in the Builder Hub:** Instant Live Stream puts your camera live in the browser and plays it back next to you, latency included. [Start for Free](https://builder.nanocosmos.net)
