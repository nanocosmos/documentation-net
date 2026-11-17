---
id: gs/quickstart
title: "Quickstart: live in 5 minutes"
description: Create a free account in the Builder Hub, go live from your browser or encoder with Instant Live Stream, and watch your stream play in real time.
updated: 2026-11-17
---

This quickstart takes you from nothing to a live stream playing in a browser, in about five minutes. You use the Builder Hub and its Instant Live Stream tool; no install, no code. If you don't want an account yet, you can do the same as a guest.

## Before you start

| You need | Details |
|---|---|
| Browser | A current Chrome, Firefox, Edge or Safari on a desktop computer |
| Camera and microphone | To go live from the browser. Your browser asks for access the first time. |
| Encoder (optional) | OBS, vMix, Wirecast, ffmpeg or a hardware encoder that sends RTMP, if you'd rather stream from there |

## Step 1: Create a free account in the Builder Hub

1. Open the [Builder Hub](https://builder.nanocosmos.net).
2. Under **What do you want to build with real-time video?**, type what you want to build in a sentence (for example *live casino tables with real dealers*) and click **Continue**. The hub matches your words to a pre-set use-case profile (here: iGaming & Live Casinos) and shows the tools for it. No AI is involved; **Show me every tool** skips the profile.
3. At **Do you have a nanocosmos account?**, click **No, create a free account**.
4. Enter your **Company name** (at least 3 characters), **Work email**, **Password** and **Confirm password**, pick **What is your use case?**, and accept the Terms of Service and Privacy Policy.
5. Click **Start For Free**.
6. Confirm your email from the message in your inbox, then click **Sign in** and sign in with that email.

Your free account has every feature, with 50 GB of traffic free every month and no credit card. See [Free account, packages & limits](#/gs/account).

> [!NOTE]
> **Just want to look first?** Click **Skip, just start streaming** on the entry page. You go straight in as a guest and can run Step 2 right away. Read [Guest test streams vs streams in your organisation](#guest-test-streams-vs-streams-in-your-organisation) below before you share anything.
>
> **Already a customer?** Click **Sign in** and use your nanoStream Dashboard email and password.

## Step 2: Start an Instant Live Stream

1. In the menu, open **Build › Stream › Instant Live Stream**.
2. Leave **Live Processing: replay** on if viewers should be able to rewind and watch again later, or switch it off for live only.
3. Choose where your video comes from:
   - **This browser**: click **Allow mic & camera**. Nothing to install.
   - **Your own encoder**: click **Get RTMP settings**.

A new stream is created as soon as you choose. Two badges at the top show **Ultra-Low Latency** and whether your browser plays the stream over MOQ (Media over QUIC). If it doesn't, the stream still plays with ultra-low latency over H5Live.

<!-- VERIFY: "This browser", "Allow mic & camera", "Get RTMP settings", "Start Streaming", "Change input" and the Watch live fields are taken from the Builder Hub docs of 2026-10-29; Instant Live Stream runs in a frame, so check the labels against the live tool. -->

## Step 3: Go live

### From your browser

1. Allow camera and microphone access when the browser asks. Your preview appears as **Broadcaster (You)**.
2. Pick your **Camera** and **Microphone** if you have more than one.
3. Click **Start Streaming**.

If the page says **Camera and mic are blocked**, allow them for the site (camera icon in the address bar), then click **Try again**. **No camera or mic found** means none is connected; connect one, or click **Change input** and use an encoder.

### From your own encoder

1. In your encoder, choose a custom RTMP server. In OBS: **Settings › Stream › Service: Custom**.
2. Copy the **Server** and **Stream key** from the page into the encoder.
3. Start streaming in the encoder. The status changes from **Waiting for encoder** to **Receiving stream**.

The page checks for your stream every 5 seconds. For encoder settings that work first time (H.264, AAC, keyframe every 2 seconds), see [RTMP ingest & encoder settings](#/ingest/encoders).

## Step 4: Watch it live

Next to your source, **Watch live** plays your stream the way your viewers see it. Under the player:

| Field | What it is |
|---|---|
| Viewer link | A player page for your stream, to share |
| Embed code | An iframe to put the player on your own page |
| Latency | Playback latency, measured live |
| Bitrate | The video bitrate arriving at the player |
| Viewers | A simulated audience, for illustration only |
| Stream health | Latency average, minimum and maximum |

To stop, click **Stop Streaming** in the browser or stop your encoder. Leaving the page also stops a browser stream; the hub asks first.

## Guest test streams vs streams in your organisation

Instant Live Stream is built for trying things out. What it creates depends on how you came in, and it is not the same as the stream you'll use in production.

| | Guest test stream | Stream in your organisation |
|---|---|---|
| How you get one | Instant Live Stream as a guest (**Skip, just start streaming** or **Just have a look**) | Signed in: Instant Live Stream, **New stream** on Home or under Streams, the nanoStream Dashboard, or the REST API |
| Where it lives | A shared demo account | Your own organisation |
| Who can watch | Anyone who knows the stream name. Don't stream anything private. | Your viewers; protect it with [playback tokens](#/protect/tokens) if you need to |
| How long it lasts | This session only. Guest test streams are not kept. | Until you delete it. You can go live on it again and again. |
| Features | Instant Live Stream and Set up Adaptive Bitrate | Every feature of your account |
| Counts against your traffic | No | Yes |

Signed in, Instant Live Stream creates its streams on your account, but it makes a **new** stream each time you choose a source. It never sends to the stream on your Home card. For a stream you keep and embed on your own site, use the stream card on Home (its **Stream name**, **RTMP server** and **Stream key**) or create one as shown in [Stream from your own encoder and embed the player](#/gs/first-stream).

<!-- VERIFY: older Builder Hub docs said "Create a stream makes a test stream every time, whether you're a guest or signed in"; the live hub (v1.55.8) says "Signed in, this test creates its streams on your account." This page follows the live hub. Confirm with the hub team. -->

## What can go wrong

| Symptom | What to do |
|---|---|
| **No stream from your encoder** after about four minutes | Check the server and stream key in the encoder, and that it sends H.264 video with AAC audio. Or click **Start the player anyway**; it plays as soon as the stream arrives. |
| The encoder connects, then disconnects | Each stream name takes one encoder at a time. Stop any other encoder sending to it. See [Troubleshooting](#/help/troubleshooting). |
| Video stutters or freezes | Lower the encoder bitrate and set a keyframe every 2 seconds. See [RTMP ingest & encoder settings](#/ingest/encoders). |
| Nothing works in the hub | Try another browser, then [open a ticket](#/help/support). |

> [!TIP]
> **Try it in the Builder Hub:** open **Instant Live Stream** and go live from your browser or encoder in seconds. See the [Builder Hub guide](#/hub/instant-live-stream). [Start for Free](https://builder.nanocosmos.net)

## Next steps

- [Stream from your own encoder and embed the player](#/gs/first-stream)
- [Builder Hub](#/tools/builder-hub): every tool, demo and account type
- [Adaptive Bitrate Streaming](#/process/abr): extra qualities for every connection
- [Key concepts & glossary](#/gs/concepts)
