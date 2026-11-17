---
id: help/faq
title: FAQ
description: Short answers to the questions people ask most about nanocosmos, grouped by topic, each with a link to the page that covers it in full.
updated: 2026-11-17
---

Short answers to the most common questions about the nanocosmos platform. Each answer links to the page that covers the topic in full. If your question isn't here, check [Troubleshooting](#/help/troubleshooting) or [get support](#/help/support).

## Account & billing

### Is nanocosmos fully managed?

Yes. nanocosmos runs the whole streaming chain for you: the ingest servers your encoder connects to, live transcoding for Adaptive Bitrate Streaming (ABR), global delivery through the nanoStream CDN, and the hosted nanoStream Player. Viewers are routed to a nearby edge automatically through geo-load-balanced DNS. You don't install, scale or patch any servers. You send a stream from your encoder or browser, embed the player, and monitor everything in nanoStream Analytics. See [How the platform works](#/gs/how-it-works).

### How do I get an account?

Create a free account in the [Builder Hub](https://builder.nanocosmos.net). If you already have a nanoStream Dashboard login, sign in to the Builder Hub with the same email and password. See [Free account, packages & limits](#/gs/account).

### What does the free account include?

Every feature, 50 GB of traffic free every month, and no credit card. See [Free account, packages & limits](#/gs/account).

### What do the packages cost?

The current prices are on https://www.nanocosmos.net/pricing/ and in the Builder Hub under **Pricing › Packages**. For a custom quote, the sales team needs your number of ingest streams, your expected streaming volume and your number of concurrent viewers. Contact them through https://www.nanocosmos.net/contact/.

### How do I change my plan or ask about an invoice?

Production accounts have their own agreement. For plan changes, invoices and payment methods, email sales@nanocosmos.net or contact your account manager.

### How much traffic does a stream use?

Traffic depends on the bitrate the encoder sends plus the bitrate each viewer receives. Per hour: `bitrate (kbit/s) × 3600 / 8 = kB per hour`. For example, 1000 kbit/s is about 450 MB per hour, per viewer. Your current usage is shown on the nanoStream Dashboard home page and in the Builder Hub.

### How do I give a colleague access?

Invite them to your organisation and give them a role. See [Organisation, users & roles](#/tools/users-roles).

### Should I use the Builder Hub, the Dashboard or the API?

The Builder Hub is the hands-on way to try and set up every tool, the nanoStream Dashboard is the full console for your organisation, and the APIs are for automation. See [Which tool to use](#/tools/which-tool).

## Streaming & ingest

### Which ingest protocols are supported?

RTMP (and RTMPS), SRT, and WebRTC, including WHIP. See [Ingest overview](#/ingest/overview).

### Which codecs should my encoder send?

H.264 video and AAC audio. <!-- VERIFY: support skill says H.265/HEVC is not supported on standard ingest; the 2023 FAQ said H.265 "upon request". Confirm before stating either way. -->

### What encoder settings do you recommend?

Set the keyframe interval (GOP) to 2 seconds, disable B-frames, and use constant bitrate (CBR) within your upload bandwidth. A long keyframe interval is the most common cause of slow stream start. See [RTMP ingest & encoder settings](#/ingest/encoders).

### Where do I find my ingest URL and stream name?

In the stream overview of the nanoStream Dashboard, in the Builder Hub, or in the stream object returned by the [nanoStream REST API](#/api/rest). Always copy both values. A mistyped stream name is one of the most common reasons a stream never goes live.

### Does RTMP ingest need a username and password?

No. Ingest is protected by other means, such as an ingest webhook that accepts or rejects each publish attempt. See [Ingest security](#/ingest/security).

### Can I stream from my browser?

Yes, with the nanoStream Webcaster or any WHIP-capable client. See [Stream from the browser](#/ingest/webcaster) and [WebRTC & WHIP ingest](#/ingest/whip).

### Can I stream audio only?

Yes. The nanoStream Webcaster also supports audio-only and video-only broadcasts. See [Webcaster guides](#/webcaster/guides).

### Can I stream from an IP camera?

Yes, if the camera or a connected encoder sends RTMP or SRT. Otherwise, connect the camera to an encoder such as OBS or ffmpeg and send the stream from there. See [RTMP ingest & encoder settings](#/ingest/encoders).

### Can viewers get different qualities depending on their connection?

Yes. Enable live transcoding to create an ABR ladder, and the player switches between the renditions automatically. Streams with transcoding use a different ingest host than passthrough streams. See [Adaptive Bitrate Streaming & live transcoding](#/process/abr).

### Can I send my stream to YouTube or Facebook at the same time?

Yes, with push targets. See [Restream to YouTube, Facebook & other platforms](#/process/restream).

## Playback & player

### Which player do I need?

The nanoStream Player. It plays MOQ (Media over QUIC) as the primary technology and falls back to H5Live automatically when a browser or network doesn't support MOQ. See [nanoStream Player](#/player/overview) and [Playback technologies](#/play/technologies).

### Is MOQ experimental?

No. MOQ is a production playback technology, rolled out globally, with automatic fallback to H5Live. See [Playback technologies](#/play/technologies).

### Which browsers are supported?

All current major browsers on desktop and mobile. Test on real devices, not browser emulation. See [Supported browsers & devices](#/player/browsers).

### How low is the latency?

nanocosmos delivers ultra-low latency. The actual figure depends on your encoder settings, the network and the player's latency control mode. See [Latency & latency control modes](#/play/latency).

### Can I play a stream in VLC or a native app?

Fallback MP4, HLS and RTMP playback URLs exist, but they are unsupported and lack the buffer and latency control of the nanoStream Player. In native apps, use the player in a WebView instead. See [Playback technologies](#/play/technologies) and [Player features](#/player/features).

### How do I make the player responsive?

Set `style.width` and `style.height` to `"auto"` in the player config, then give the player's container a `padding-bottom` that matches the aspect ratio (56.25% for 16:9, 75% for 4:3). See [Embed the player](#/play/embed).

### Why doesn't the stream start automatically?

Browsers block autoplay with sound until the viewer interacts with the page. The player reports error `1005` in that case. Start muted, or start playback from a click or tap. See [Player features](#/player/features) and [Events & error codes](#/player/events-errors).

### Can I show several streams on one page?

Yes. See [Multi-Player](#/exp/multi-player).

### Our corporate firewall blocks playback. What do we allow?

Allow by domain name, not by IP address. The platform uses geo-load-balanced DNS, so IP addresses change, and no static IP list or static hostname is available. See [Global delivery & nanoStream CDN](#/play/delivery).

## Security

### How do I stop others from embedding or watching my streams?

Use playback tokens (JWT). Tokens are created on your server, expire, and can be limited to a stream, a website domain or a client. See [Playback tokens](#/protect/tokens).

### Can I turn on token protection for one stream only?

No. Secure playback is an organisation setting: when it's on, every stream of that organisation needs a token. If you need open and protected streams side by side, use two organisations. See [Security overview](#/protect/overview).

### How do I control who can publish to my streams?

See [Ingest security](#/ingest/security).

### Can I block viewers by IP, referrer or country?

nanoStream Guardian adds IP, referrer and geographic restrictions per stream. For large-scale or contractual country restrictions, talk to the nanocosmos team. See [nanoStream Guardian](#/protect/guardian).

### Can I end a viewer's session or invalidate a token early?

Yes. See [Token revocation & session control](#/protect/revocation).

## Captions, Recording & Multi-Camera

### Can I add live captions and translations?

Yes, with AI Live Captions. Captions start automatically when the stream goes live and work with secure and non-secure streams. Your page or player integration decides how captions are shown. See [AI Live Captions & translations](#/exp/captions).

### How do I check whether captions are enabled for my organisation?

In the nanoStream Dashboard, open your organisation and check **Enabled Packages**. See [AI Live Captions & translations](#/exp/captions).

### How do I record a live stream?

Use [On-Demand Recording](#/exp/recording) to start and stop each recording yourself, or record continuously with [Live Processing](#/process/live-processing).

### Can viewers rewind a live stream?

Yes, with Live replay. See [Live replay](#/exp/replay).

### How does Multi-Camera work?

Each camera angle is its own stream with its own encoder. You group the streams and switch which one is on air, while viewers watch one continuous video. See [Multi-Camera](#/exp/multi-camera).

## nanoStudio

### What is nanoStudio?

nanoStudio is the production core of nanocosmos. It changes what viewers see in the cloud pipeline, with no extra hardware or software on set. Its first tool is nanoStudio Chroma. See [nanoStudio overview](#/studio/overview).

### What does nanoStudio Chroma do?

It replaces a green or blue screen server-side and creates several branded outputs from one camera feed. Each output has its own background (MP4, PNG, JPG or another live stream), PNG overlay, tags and ABR ladder. See [nanoStudio Chroma: getting started](#/studio/chroma-start).

### Do I need a separate account for nanoStudio?

No. nanoStudio uses your existing account, streams and players. Features are enabled per organisation. See [nanoStudio overview](#/studio/overview).

## Webcaster

### What is the nanoStream Webcaster?

A JavaScript library that turns a browser into a live encoder over WebRTC. The current version is v6. See [nanoStream Webcaster: getting started](#/webcaster/overview).

### Which browser should I use for the Webcaster?

Chrome or Edge give the most reliable WebRTC support. The page must be served over HTTPS, and the viewer must allow camera and microphone access. See [Webcaster guides](#/webcaster/guides).

### My camera isn't detected. What can I check?

Check that the browser has camera permission, that no other application is using the camera, and that the page runs over HTTPS. See [Troubleshooting](#/help/troubleshooting#webcaster-camera-microphone-or-browser-streaming-problems).

### I still use Webcaster v5. What now?

v5 is legacy. Move to v6 with the migration guide in [Webcaster API reference & v5 → v6 migration](#/webcaster/api).

## Analytics

### Where do I see how my streams perform?

In nanoStream Analytics. The Analytics dashboard shows viewers, playtime, buffering, latency, startup time and ingest health, and the Analytics API returns the same data for your own tools. See [nanoStream Analytics overview](#/analytics/overview).

### Which time zone does Analytics use?

UTC. Convert your local time before you compare it with Analytics data or report a time to support.

### Why don't I see MOQ views under H5Live?

Since Analytics API 2.36.0 and Analytics dashboard 2.34.0, MOQ playback is reported on its own MOQ page and `/v2/moq/*` routes, and H5Live metrics cover WebSocket/MSE playback only. See [Metrics explained](#/analytics/metrics).

### Can I get notified when a stream has a problem?

Yes, with alerts and email notifications. See [Alerts, monitoring & email notifications](#/analytics/alerts).

## Next steps

- [Troubleshooting](#/help/troubleshooting)
- [Key concepts & glossary](#/gs/concepts)
- [Get support](#/help/support)

> [!TIP]
> **Try it in the Builder Hub:** go live in a few minutes with Instant Live Stream and try every tool on your own streams. [Start for Free](https://builder.nanocosmos.net)
