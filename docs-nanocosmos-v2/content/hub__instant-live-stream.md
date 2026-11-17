---
id: hub/instant-live-stream
title: Instant Live Stream
description: Go live from your browser or encoder in the Builder Hub and watch your stream play in real time, with latency measured live.
updated: 2026-11-17
---

Instant Live Stream is the fastest way to see nanoStream working. You go live from your camera in the browser, or from your own encoder, and your stream plays right next to it the way your viewers see it, with latency and bitrate measured live. It's built for trying things out, not for the stream you'll run in production.

## Who can use it

| Account | What happens |
|---|---|
| Guest | Works. Each stream is a test stream on a shared demo account and is not kept. Anyone who knows its name can watch it. |
| Free account | Works. Signed in, the tool creates its streams on your account. |
| Production account | Works, on your account. |

## Before you start

- A current Chrome, Firefox, Edge or Safari on a desktop computer.
- A camera and microphone for the browser path, or an encoder that sends RTMP (OBS, vMix, Wirecast, ffmpeg) for the encoder path.

## Go live

1. In the menu, open **Build › Stream › Instant Live Stream**. The page opens on **Choose where your video comes from**.
2. Leave **Live Processing: replay** on if viewers should be able to rewind while you're live and watch again later. Switch it off for live only; nothing is stored.
3. Choose a path. A new stream is created as soon as you click:
   - **This browser** › **Allow mic & camera**
   - **Your own encoder** › **Get RTMP settings**

Two badges show **Ultra-Low Latency** and whether your browser plays the stream over MOQ (Media over QUIC). Without MOQ the stream still plays with ultra-low latency over H5Live.

### From your browser

1. Allow camera and microphone access when the browser asks. Your preview appears as **Broadcaster (You)**.
2. Pick the **Camera** and **Microphone** if you have more than one.
3. Click **Start Streaming**. The button changes to **Stop Streaming**.

### From your own encoder

1. In the encoder, choose a custom RTMP server (OBS: **Settings › Stream › Service: Custom**).
2. Copy the **Server** and **Stream key** from the page into it.
3. Start streaming. The badge changes from **Waiting for encoder** to **Receiving stream**.

To switch paths, click **Change input**. The next path you choose creates a new stream.

## What you get

Under **Watch live**, the **Live Player (Your Viewers)** plays your stream. Below it:

| Field | What it is |
|---|---|
| **Viewer link** | A player page for your stream, to share |
| **Embed code** | An iframe to put the player on your own page. With replay on, it's the player with rewind. |
| **Latency** | Playback latency, measured live |
| **Bitrate** | The video bitrate arriving at the player |
| **Viewers** | A simulated audience, for illustration only |
| **Stream health** | Latency **Average**, **Minimum** and **Maximum** |

To stop, click **Stop Streaming** or stop your encoder. Going back to the input choice while you're live from the browser asks first: **Keep streaming** or **Stop and go back**.

Instant Live Stream makes a new stream each time you choose a source. It never sends to the stream on your Home card. For a stream you keep and embed on your own site, use the stream card on Home or the [Go Live Workflow](#/hub/go-live-workflow).

## What can go wrong

| Symptom | What to do |
|---|---|
| **Camera and mic are blocked** | Allow them for the site (camera icon in the address bar), then click **Try again**. Or use **Change input** and an encoder. |
| **No camera or mic found** | Connect one and click **Try again**, or switch to your encoder. |
| **No stream from your encoder** after a few minutes | Check the server and stream key, and that the encoder sends H.264 video with AAC audio. **Start the player anyway** plays as soon as the stream arrives. |
| Encoder connects, then drops | Only one encoder can send to a stream name at a time. Stop any other encoder. |
| Video stutters | Lower the encoder bitrate and set a keyframe every 2 seconds. See [RTMP ingest & encoder settings](#/ingest/encoders). |

> [!NOTE]
> **Detailed documentation:** [Quickstart: live in 5 minutes](#/gs/quickstart) (including guest test streams vs. streams in your organisation) · [Latency & latency control modes](#/play/latency) · [Playback technologies](#/play/technologies) · [Live replay](#/exp/replay)

## Next steps

- [Go Live Workflow](#/hub/go-live-workflow): go live on a stream you keep
- [Adaptive Bitrate Streaming in the hub](#/hub/abr): extra qualities for every connection
- [Embed the player on your website](#/play/embed)
