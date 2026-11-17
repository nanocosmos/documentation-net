---
id: hub/recording
title: On-Demand Recording in the Builder Hub
description: Start and stop recordings of your live stream in the Builder Hub and play each file back on demand, without writing code.
updated: 2026-11-17
---

On-Demand Recording records exactly the moments you choose while your stream is live. You start and stop each recording yourself, and every recording becomes its own file, ready to play or share about a minute later. The Builder Hub tool lets you try this on your own stream before you build it into your application.

## Who can use it

| Account | What happens |
|---|---|
| Guest | Marked **Sign in** in the menu. To see a recording played back without an account, open **Live & Replay Player** under **Demos**. |
| Free account | Works. |
| Production account | Works when recording is on for your organisation. If it isn't, the menu item is marked off. |

## Before you start

- An encoder that sends RTMP (OBS, vMix, ffmpeg or hardware).
- Optional: an existing stream of yours. Otherwise the tool creates one.

## Record

Open **Build › Stream › Record on demand**. The tool opens on the stream selected on your Home card, if there is one.

1. **Sign in.** Your Builder Hub sign-in carries over; the step shows **Signed in as …**.
2. **Your stream.** Click **Create a stream** (a new stream is created recordable), pick one under **Your recent streams**, or type a stream name or ID into **Or use an existing stream** and click **Use this stream**. The step then shows **Stream ready**.
3. Copy the **Ingest URL (for OBS / ffmpeg)** and the **Stream key** into your encoder and start streaming.
4. **Live player** plays your stream once it's live. **Open in new tab ↗** opens it on its own.
5. Optionally type a **Recording label**: letters, digits and `_`, up to 64 characters. Leave it empty for an automatic name.
6. Click **Start recording**. A clock runs, and the player gets a red frame with a **Rec** tag.
7. Click **Stop recording**.

> [!IMPORTANT]
> In the Builder Hub, each recording stops after 30 seconds. To record as long as you need, use the On-Demand Recording API.

## What you get

Under **On Demand Recording**, every file you recorded is listed. A new file shows **Processing recording — the file appears shortly.** About a minute after you stop, click **Play** to watch it, or **Copy link** to share it.

The row **Session · Full session · auto** is the continuous recording of the whole session. It starts and stops with the stream and can't be controlled here; it reads **Inactive** when it's off for the stream.

## What can go wrong

| Symptom | What to do |
|---|---|
| *Could not start recording* | The stream must be live. Start your encoder first and wait until the player shows it. |
| The label is rejected | Use only letters, digits and `_`, up to 64 characters; no dashes, dots or spaces. `default` is reserved. |
| No file after stopping | Wait about a minute; files appear once processing is done. |
| *Could not load stream* | Check the stream name or ID, and that it belongs to your organisation. |
| *Your session ended* | Sign in to the Builder Hub again. |
| Recording is off for your account | The menu item is marked off. [Get support](#/help/support) to switch it on. |

> [!NOTE]
> **Detailed documentation:** [On-Demand Recording](#/exp/recording) (start and stop recordings with REST calls, files, errors) · [nanoStream Real-Time API](#/api/realtime) · [Live replay](#/exp/replay) (rewind for viewers, a different feature)

## Next steps

- [Go Live Workflow](#/hub/go-live-workflow)
- [AI Live Captions in the hub](#/hub/captions)
- [Live Processing](#/process/live-processing): continuous recording and replay
