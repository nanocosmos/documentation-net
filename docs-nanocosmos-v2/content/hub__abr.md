---
id: hub/abr
title: Adaptive Bitrate Streaming in the Builder Hub
description: Describe your viewers, get suggested qualities, create an ABR stream and watch the player switch between qualities - all in the Builder Hub.
updated: 2026-11-17
---

Adaptive Bitrate Streaming (ABR) delivers your stream in extra qualities, so every viewer gets the best picture their connection can carry. In the Builder Hub you describe who watches, the hub suggests the qualities, and you go live from your encoder and watch the player move between them. No configuration files, no API calls.

## Who can use it

| Account | What happens |
|---|---|
| Guest | Works. The stream is a test stream on our demo account, with the qualities you pick. |
| Free account | Works. The stream is a new stream on your account. |
| Production account | Works when ABR is on for your organisation. If it isn't, the page reads *Adaptive Bitrate Streaming is not on your account yet.* |

## Before you start

- An encoder that sends RTMP (OBS, vMix, Wirecast, ffmpeg or hardware).
- Encoder output at least the size of your top quality, for example 1080p at 4,500 kbps, with H.264 video, AAC audio and a keyframe every 2 seconds.

## Set it up

Open **Build › Stream › Set up Adaptive Bitrate**.

1. **Who watches, and on what?** Describe your viewers in the box, for example *a live casino watched mostly on phones, in Europe and Latin America*. Click the needs that fit: **Phones on mobile data**, **Weak or far-away networks**, **Sport or fast motion**, **Talking heads or slides**, **Large screens, best quality**. Words you type switch matching needs on when you leave the box.
2. Under **Your encoder sends**, choose **1080p**, **720p** or **480p**.
3. **Suggested qualities.** Check the qualities on top of your original. Swap one from its list, **Remove** one, **Add a quality** (up to three), or **Suggest again**. Only qualities no bigger than your source are offered.
4. **Your stream.** Choose **Create a stream** and click **Create stream with 3 extra qualities** (the number follows your choice). Or choose **Select existing stream** and click **Use this stream** next to a stream that already has ABR.
5. **Go live from your encoder.** Copy the **RTMP server** and **Stream name/key** into your encoder (OBS: **Settings › Stream › Service: Custom**) and start streaming. The badge changes from **Not live yet** to **Live**.
6. **Watch it adapt.** One adaptive player plays your stream, with every quality listed beside it: **Your original**, then each extra quality with its size, bitrate and frame rate.

To try other qualities, click **Start over with other qualities**. The next stream you create is a new one. The page remembers your stream, so if you leave and come back it opens on the go-live step again.

## What you get

A stream with up to three extra qualities plus your original. Viewers start on the best quality their connection carries, and the player moves up or down on its own. Embed it like any other stream; see [Embed the player on your website](#/play/embed).

## What can go wrong

| Message or symptom | What to do |
|---|---|
| *Adaptive Bitrate Streaming is not on your account yet.* | Ask your account team or [contact support](#/help/support) to switch it on. |
| *No extra qualities on this account yet.* | Click **Ask us to turn them on**. |
| An existing stream shows **No Adaptive Bitrate** | Extra qualities are set when a stream is created. Create a new stream with the qualities you want. |
| *Waiting for your encoder.* stays | Check the server and stream key; the page checks every 5 seconds. |
| Some qualities stutter or switch badly | Send at least your top quality, with a keyframe every 2 seconds. See [RTMP ingest & encoder settings](#/ingest/encoders). |
| The create button turns into **Try again** | The error is shown under it. Retry, or [get support](#/help/support). |

> [!NOTE]
> **Detailed documentation:** [Adaptive Bitrate Streaming & live transcoding](#/process/abr): how ABR works, the recommended ladder, and setting it up in the nanoStream Dashboard or with the REST API.

## Next steps

- [Instant Live Stream](#/hub/instant-live-stream)
- [Stream groups](#/process/stream-groups): how the qualities of an ABR stream belong together
- [nanoStream Analytics overview](#/analytics/overview): check your viewers' playback quality
