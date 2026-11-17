---
id: ingest/overview
title: Ingest overview
description: Compare RTMP, SRT, WebRTC/WHIP and browser ingest, find every ingest endpoint and port, and pick the right protocol for your setup.
updated: 2026-11-17
---

Ingest is how your live video gets into nanoStream. You send one stream from an encoder, a hardware device or a browser, and the platform takes it from there: live transcoding, Live Processing, delivery and playback. This page compares the ingest protocols and lists every ingest endpoint in one place.

## Choose a protocol

| Protocol | Use it when | Video / audio | Typical sender |
|---|---|---|---|
| **RTMP** | You want the default that works with almost every encoder. Start here. | H.264 / AAC | OBS, vMix, Wirecast, ffmpeg, hardware encoders |
| **RTMPS** | Same as RTMP, but the connection is encrypted. Use it for public or production setups. | H.264 / AAC | Encoders with RTMPS support |
| **SRT** | Your network is unstable, long-distance or mobile. SRT recovers lost packets and adapts to jitter. | H.264 / AAC in MPEG-TS | OBS (25.0+), vMix, hardware encoders |
| **WebRTC / WHIP** | Your encoder or camera speaks WHIP, or you build your own WebRTC sender. | H.264 / Opus | WHIP-capable encoders, e.g. Osprey Talon |
| **Browser (nanoStream Webcaster)** | You want to go live from a browser with no software to install. | H.264 / Opus | Builder Hub, nanoStream Dashboard, your own web app |

Whatever you send, viewers watch with the nanoStream Player over MOQ (Media over QUIC) or H5Live. SRT and WHIP are ingest-only protocols.

> [!NOTE]
> H.265/HEVC ingest is not part of the standard setup. Send H.264. If you need H.265, ask us first.
<!-- VERIFY: live_encoding lists "H.265, SRT, RTSP: On Request"; the support reference says "H.265/HEVC is not supported". Wrote "not standard, ask us". Also SRT is listed "on request" there but is fully documented elsewhere — treated SRT as standard. -->

## Ingest endpoints

Every stream has a **stream name** in the form `XXXXX-YYYYY`. Your encoder uses it as the stream key. You get it, together with the exact ingest URL, when you create a stream in the Builder Hub, the nanoStream Dashboard or with the nanoStream REST API (field `ingest.rtmp.url` and `ingest.rtmp.streamname`).

> [!IMPORTANT]
> Always copy the ingest server from the Builder Hub, the Dashboard or the API response. It can contain a stream-specific prefix, for example `rtmp://XXXXX-YYYYY.bintu-vtrans.nanocosmos.de/live`. Use it exactly as shown.

| Protocol | Server / URL | Port | Transport |
|---|---|---|---|
| RTMP, no transcoding | `rtmp://bintu-stream.nanocosmos.de/live` | 1935 | TCP |
| RTMP, with live transcoding or Live Processing | `rtmp://bintu-vtrans.nanocosmos.de/live` | 1935 | TCP |
| RTMPS, no transcoding | `rtmps://bintu-stream.nanocosmos.de:1937/live` | 1937 | TCP |
| RTMPS, with live transcoding or Live Processing | `rtmps://bintu-vtrans.nanocosmos.de:1937/live` | 1937 | TCP |
| SRT, global (recommended) | `srt://bintu-srt.nanocosmos.de:5000` | 5000 | UDP |
| SRT, Europe | `srt://bintu-srt-eu.nanocosmos.de:5000` | 5000 | UDP |
| SRT, North America | `srt://bintu-srt-us.nanocosmos.de:5000` | 5000 | UDP |
| SRT, South America | `srt://bintu-srt-sa.nanocosmos.de:5000` | 5000 | UDP |
| SRT, Asia | `srt://bintu-srt-as.nanocosmos.de:5000` | 5000 | UDP |
| WHIP | `https://bintu-webrtc.nanocosmos.de/p/webrtc` | 443 | HTTPS for signalling; media over UDP (see [Firewall ports](#/ingest/overview#firewall-ports)) |

With RTMP and RTMPS, the server URL and the stream name are often entered separately (server + stream key). Some encoders want one combined URL: `rtmp://bintu-stream.nanocosmos.de/live/XXXXX-YYYYY`.

The SRT and WHIP URLs need extra parameters (stream ID, latency, stream name). See [SRT ingest](#/ingest/srt) and [WebRTC & WHIP ingest](#/ingest/whip) for the full URL.

### Which RTMP host: `bintu-stream` or `bintu-vtrans`?

- `bintu-stream` takes a single stream and passes it through as is.
- `bintu-vtrans` is the transcoding ingest. Streams with [Adaptive Bitrate Streaming](#/process/abr) or [Live Processing](#/process/live-processing) must arrive here, or the extra qualities, recordings and thumbnails are never produced.

Sending an ABR stream to `bintu-stream` is the most common reason why only the original quality plays. A stream without transcoding also works on `bintu-vtrans`.

### Regions and routing

The global RTMP and SRT hosts route your encoder automatically to the nearest available ingest point. For SRT you can override this with a regional domain from the table above, for example to test a region.

For setups that need a backup feed, there are A/B ingest domains that are guaranteed to land in different data centers within one region:

| Region | A endpoint | B endpoint |
|---|---|---|
| EU | `bintu-vtrans-eu-a.nanocosmos.de` | `bintu-vtrans-eu-b.nanocosmos.de` |
| US | `bintu-vtrans-us-a.nanocosmos.de` | `bintu-vtrans-us-b.nanocosmos.de` |
| AS | `bintu-vtrans-as-a.nanocosmos.de` | `bintu-vtrans-as-b.nanocosmos.de` |

Send the same content to **two different stream names**: stream A to the `-a` host, stream B to the `-b` host of the same region. Never publish one stream name twice. The player then switches between A and B when one fails; see [Global delivery & nanoStream CDN](#/play/delivery). These are transcoding hosts, built for ABR stream groups.
<!-- VERIFY: full A/B server URL form. Source gives "[STREAM-NAME-A].bintu-vtrans-eu-a.nanocosmos.de" (host only, with stream-name prefix). Confirm the complete rtmp:// URL and path (/live) before publishing a full example. -->

## Firewall ports

If your encoder sits behind a corporate firewall, open these outbound connections:

| Protocol | Ports |
|---|---|
| RTMP | TCP 1935 |
| RTMPS | TCP 1937 |
| SRT | UDP 5000. Many firewalls block UDP by default. |
| WebRTC / WHIP | TCP 443 (API calls), port 80 for TURN (UDP and TCP), UDP 40000–50000 (media) |
<!-- VERIFY: the 2023 FAQ says "RTMP is using ports 1935 or 80". Unclear whether RTMP ingest on port 80 is still offered; left it out. -->

For more on hosts and allowlists, see [Global delivery & nanoStream CDN](#/play/delivery) and [Network diagnostics](#/help/network).

## What can go wrong

| Symptom | Likely cause | Fix |
|---|---|---|
| Encoder says "connection refused" | Wrong host or port | Copy the ingest URL from the Dashboard again |
| Encoder connects but the stream never goes live | Wrong stream name, or your ingest webhook rejected it | Check the stream name; check your webhook, see [Ingest security](#/ingest/security) |
| Only the original quality plays | ABR stream sent to `bintu-stream` | Use the `bintu-vtrans` URL from the Dashboard |
| SRT fails, RTMP works | UDP 5000 blocked | Open UDP 5000 or use RTMP |
| RTMPS fails, RTMP works | Encoder lacks RTMPS or TLS 1.2+ support | Update the encoder |

More checks are on [Troubleshooting](#/help/troubleshooting).

## Next steps

- [RTMP ingest & encoder settings](#/ingest/encoders): recommended settings and recipes for OBS, vMix, Wirecast and ffmpeg
- [SRT ingest](#/ingest/srt)
- [Stream from the browser](#/ingest/webcaster)
- [Ingest security](#/ingest/security)

> [!TIP]
> **Try it in the Builder Hub:** Instant Live Stream gives you a test stream with its RTMP server and stream key, or lets you go live from your browser in seconds. See the [Builder Hub guide](#/hub/instant-live-stream). [Start for Free](https://builder.nanocosmos.net)
