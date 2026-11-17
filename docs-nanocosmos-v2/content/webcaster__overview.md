---
id: webcaster/overview
title: "nanoStream Webcaster: getting started"
description: Add browser-based live streaming to your web app with the nanoStream Webcaster v6 SDK - install it, go live with a minimal example, and know your ingest options.
updated: 2026-11-17
---

nanoStream Webcaster is a JavaScript SDK that turns a web page into a live encoder. It captures a camera, microphone, screen or canvas in the browser and sends it over WebRTC to nanocosmos, where it becomes a regular nanoStream live stream that viewers watch with the [nanoStream Player](#/player/overview). This page covers version 6, the current version.

> [!TIP]
> Just want to go live from your browser without writing code? Use the browser camera in the Builder Hub or the Webcaster page in the nanoStream Dashboard. See [Stream from the browser](#/ingest/webcaster).

## When to use the Webcaster SDK

Use it when the broadcaster should go live from **your** web app, with no encoder software to install: presenters, hosts, auctioneers, coaches, support agents. You control the UI, the sources and the quality settings.

Use a dedicated encoder (OBS, vMix, hardware) over [RTMP](#/ingest/encoders) or [SRT](#/ingest/srt) instead when you need studio production, multiple cameras mixed into one picture, or the highest and steadiest quality. Any other WHIP-capable encoder can use the same WebRTC endpoint, see [WebRTC & WHIP ingest](#/ingest/whip).

## How it works

1. The SDK opens your camera and microphone (or takes a `MediaStream` you created) and shows a local preview.
2. On `startBroadcast()`, it negotiates a WebRTC connection with the nanocosmos WebRTC server using WHIP (WebRTC-HTTP Ingest Protocol). Video is encoded in the browser as H.264, audio as Opus.
3. The server forwards the stream into the nanoStream ingest over RTMP. Video passes through as it is; audio is converted on the server.
4. From there it's a normal nanoStream stream: viewers play it with ultra-low latency, and you can record it, protect it and measure it like any other stream.

The SDK is promise-based: every action returns a `Promise`, so you use `async`/`await` and `try`/`catch`. It ships with TypeScript definitions.

## Requirements

- **A stream.** Create one in the [Builder Hub](https://builder.nanocosmos.net), the [nanoStream Dashboard](#/tools/dashboard) or with the [nanoStream REST API](#/api/rest). You need its stream name (`XXXXX-YYYYY`).
- **HTTPS.** Browsers only allow camera and microphone access on secure pages (`https://`, or `localhost` while developing).
- **A current browser.** Chrome, Firefox, Edge (Chromium-based), Safari and Opera support camera and microphone on desktop and mobile. Screen sharing works on desktop browsers only. Chrome and Edge have the best WebRTC support.
- **H.264 and Opus support** in the browser. WebRTC traffic must not be blocked by a firewall or VPN.

## Install

Get the SDK from GitHub:

- Clone https://github.com/nanocosmos/webcaster, or
- download it as a zip: https://github.com/nanocosmos/webcaster/archive/refs/heads/main.zip

The `dist/` folder contains `nanostream.webcaster.js` (the SDK), `nanostream.webcaster.d.ts` (TypeScript definitions) and the license. The repository also has the samples.

Include the file with a script tag. It exposes the global `window.WebcasterApiV6`:

```html
<script src="dist/nanostream.webcaster.js"></script>
<script>
  const { Webcaster, DeviceUtils, HelperUtils } = window.WebcasterApiV6;
</script>
```

The file is a UMD bundle, so you can also load it with a CommonJS or AMD loader, or import it from your bundler using the bundled type definitions.

## Minimal working example

Save this as an HTML page next to the `dist/` folder, serve it over HTTPS, and replace `<YOUR_STREAM_NAME>`. Click **Go live**, then watch the stream in the Builder Hub, the Dashboard or your own player.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>nanoStream Webcaster</title>
  <script src="dist/nanostream.webcaster.js"></script>
</head>
<body>
  <video id="preview" muted autoplay playsinline width="640"></video>
  <p>
    <button id="start" disabled>Go live</button>
    <button id="stop" disabled>Stop</button>
    <span id="status">idle</span>
  </p>

  <script>
    const { Webcaster } = window.WebcasterApiV6;

    const client = new Webcaster({
      streamName: '<YOUR_STREAM_NAME>',
      serverUrl: 'https://bintu-webrtc.nanocosmos.de/p/webrtc',
      ingestUrl: 'rtmp://bintu-stream.nanocosmos.de:1935/live',
      previewVideoElId: 'preview',
      reconnect: true
    });

    const startBtn = document.getElementById('start');
    const stopBtn = document.getElementById('stop');
    const statusEl = document.getElementById('status');

    client.onError = (err) => console.error('Webcaster error:', err);
    client.onStateChange = () => {
      statusEl.textContent = client.getUpstreamStatus().connectionState || 'idle';
    };

    // Opens camera and microphone, then shows the preview.
    client.setup()
      .then(() => {
        client.startPreview();
        startBtn.disabled = false;
      })
      .catch((err) => console.error('Setup failed:', err));

    startBtn.addEventListener('click', async () => {
      startBtn.disabled = true;
      try {
        await client.startBroadcast();
        stopBtn.disabled = false;
      } catch (err) {
        console.error('Could not start the broadcast:', err);
        startBtn.disabled = false;
      }
    });

    stopBtn.addEventListener('click', async () => {
      stopBtn.disabled = true;
      try {
        await client.stopBroadcast();
      } finally {
        startBtn.disabled = false;
      }
    });
  </script>
</body>
</html>
```

The call order is always: `new Webcaster(config)` → `setup()` → optional `startPreview()` → `startBroadcast()` → `stopBroadcast()`. After `stopBroadcast()` you can start again with the same camera. Call `dispose()` when you're done with the instance.

## Server and ingest URLs

| Config key | Value | What it is |
|---|---|---|
| `serverUrl` | `https://bintu-webrtc.nanocosmos.de/p/webrtc` | The nanocosmos WebRTC (WHIP) server the browser connects to |
| `ingestUrl` | `rtmp://bintu-stream.nanocosmos.de:1935/live` | The nanoStream RTMP ingest the server forwards your stream to |
| `streamName` | `XXXXX-YYYYY` | Your stream name. It's the `ingest.rtmp.streamname` of the stream. |

Both URLs are the SDK's defaults, so you can leave them out. Set them explicitly if your stream uses a different ingest URL; use the `ingest.rtmp.url` your stream shows in the Dashboard or the REST API.

### Custom publish parameters

You can append your own arguments to the stream name, for example `?passcode=abc&tenant=42`. nanocosmos passes them unchanged to your publish webhook (see [Webhooks](#/api/webhooks)). The SDK passes `streamName` through as is, so URL-encode the arguments yourself:

```js
const client = new Webcaster({
  streamName: 'XXXXX-YYYYY' + encodeURIComponent('?passcode=abc&tenant=42')
});
```

Unencoded arguments are treated as separate WHIP query parameters and don't reach your webhook.

## Secure ingest

Treat the stream name as a publishing credential: anyone who has it can publish to the stream. Keep it out of public pages where you can, create streams per session from your backend, and use custom publish parameters plus your publish webhook to check who is going live. See [Ingest security](#/ingest/security).

Version 5 supported signed ingest tokens (JWT). In v6 the `auth` config option exists but is disabled, and the WHIP endpoint doesn't require a bearer token.

<!-- VERIFY: v6 API reference says Config.auth is "Disabled for now"; WHIP guide says "Bearer token authorization isn't required in the current implementation". Confirm whether token-based secure ingest is planned for v6 and whether the publish webhook can reject a publish (the docs only say it receives the custom arguments). -->

## Play the stream

The stream plays like any other nanoStream stream:

- In the Builder Hub or the Dashboard's playout page.
- On your own page with the nanoStream Player. See [Embed the player](#/play/embed).
- With [playback tokens](#/protect/tokens) if your organisation uses secure playback.

> [!NOTE]
> The old Webcaster demo page says the Webcaster does not support live transcoding (ABR). Check this before you plan ABR renditions for browser ingest.

<!-- VERIFY: "Currently, the nanoStream Webcaster does not support live transcoding" is stated on /docs/webrtc/nanostream_webrtc_demos (Nov 2025). Confirm whether this still applies; if not, remove the note. -->

## Samples

Append your stream name to one of the hosted samples to test without writing code:

| Sample | URL |
|---|---|
| Main sample (full lifecycle, config editor, side-by-side player) | `https://nanocosmos.github.io/webcaster/samples/index.html?streamName=<YOUR_STREAM_NAME>` |
| Minimal sample (play = start, pause = stop) | `https://nanocosmos.github.io/webcaster/samples/minimal/index.html?streamName=<YOUR_STREAM_NAME>` |
| Screen share | `https://nanocosmos.github.io/webcaster/samples/screenshare/index.html?streamName=<YOUR_STREAM_NAME>` |

All samples also take `ingestUrl`, `serverUrl`, `maxAudioBitrateBps`, `transcodeAudioBitrateBps`, `maxVideoBitrateBps` and `maxEncodingFramerate` as URL parameters. In the main sample, changes in the **WebcasterApiV6.Config** editor are written to the address bar, so you can reload or share the configured URL.

## Version 5 is legacy

Version 6 (first public release 6.0.2, December 2023; current 6.2.4, August 2026) replaces version 5. v5 used a proprietary WebSocket protocol and an event-based API (`RtcUser`); v6 uses WHIP and promises. If you still run v5, follow the [v5 → v6 migration guide](#/webcaster/api#migrate-from-v5-to-v6). The v5 docs are listed under [Legacy & retired docs](#/help/legacy).

## Next steps

- [Webcaster guides](#/webcaster/guides): devices, screen sharing, quality, reconnect, stats
- [Webcaster API reference](#/webcaster/api)
- [WebRTC & WHIP ingest](#/ingest/whip)

> [!TIP]
> **Try it in the Builder Hub:** go live from your browser camera with Instant Live Stream before you write any code. [Start for Free](https://builder.nanocosmos.net)
