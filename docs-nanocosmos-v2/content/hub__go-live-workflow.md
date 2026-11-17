---
id: hub/go-live-workflow
title: Go Live Workflow
description: The guided Builder Hub path on your own stream - pick or create a stream, go live from your encoder, watch it, and share the replay.
updated: 2026-11-17
---

The Go Live Workflow walks you through a real stream on your own account, one step at a time: choose a stream, go live from your encoder, watch it play, and share the replay afterwards. Unlike [Instant Live Stream](#/hub/instant-live-stream), it works on streams you keep. Captions are off unless you add them.

## Who can use it

| Account | What happens |
|---|---|
| Guest | Marked **Sign in** in the menu. Clicking it opens the sign-in form. |
| Free account | Works. |
| Production account | Works on your organisation's streams. |

## Before you start

- A free account or your existing login. See [Sign in, accounts & usage](#/hub/accounts).
- An encoder that sends RTMP: OBS, vMix, Wirecast, ffmpeg or a hardware encoder.

## Go live

Open **Build › Stream › Go Live Workflow**. The steps open one after the other; each finished step shows a tick and a summary.

1. **Login.** Your Builder Hub sign-in carries over, so this step is already done.
2. **Your stream.** Click **Create new stream**, or **Load your Stream** and enter its stream name. **Stream options** lets you add tags and, when your account has them, extra qualities for adaptive playback. To pick another stream later, click **Change**.
3. **Live Replay.** On by default for a new stream, so viewers can watch again after the event. Switch it off in the step's head if you don't want a replay. The step only shows when your organisation has live replay.
4. **Live Captions.** Optional; it reads **Streaming without captions.** Click **Add captions** to choose a spoken language and translations. See [AI Live Captions in the hub](#/hub/captions).
5. **Go Live.** Copy the **Server** and **Stream name** into your encoder and start streaming. The page detects the stream on its own and shows **Stream connected.** Open the player to watch it.
6. **Replay & download.** Stop your encoder. The page shows **Stream finished — preparing your replay.** About 1–2 minutes later, **Watch Replay** and **Copy Replay link** appear.

To go again, click **Stream again** (same stream) or **Create new Stream**.

A stream that is already live is not offered under **Your stream**: the Go Live Workflow starts a new session, it never takes over one that's running.

## What you get

- A stream in your organisation that you can go live on again and again.
- A live player of your stream while you're on air.
- A replay you can watch and share by link, when Live Replay is on.

To put the player on your own site, see [Embed the player on your website](#/play/embed).

## What can go wrong

| Symptom | What to do |
|---|---|
| No video | Check that the server and stream name in your encoder are exactly as shown. |
| No replay after the stream | Live Replay was off for this run. Turn it on in the Live Replay step before the next run. Replays take 1–2 minutes to appear. |
| *This is taking longer than usual.* | Try **Watch Replay** anyway, or start another stream. |
| *Session expired* / *Please sign in again.* | Sign in to the Builder Hub again. |

If none of this helps, click **Contact Support** on the page, or see [Get support](#/help/support).

> [!NOTE]
> **Detailed documentation:** [Stream from your own encoder and embed the player](#/gs/first-stream) · [RTMP ingest & encoder settings](#/ingest/encoders) · [Live replay](#/exp/replay) · [Live Processing](#/process/live-processing)

## Next steps

- [AI Live Captions in the hub](#/hub/captions): the same workflow with captions on
- [On-Demand Recording in the hub](#/hub/recording): record moments of your stream
- [nanoStream Analytics overview](#/analytics/overview): see how your viewers' playback went
