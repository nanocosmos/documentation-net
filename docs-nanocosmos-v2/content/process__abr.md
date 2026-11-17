---
id: process/abr
title: Adaptive Bitrate Streaming & live transcoding
description: How Adaptive Bitrate Streaming (ABR) and live transcoding work, the recommended quality ladder, and how to turn them on in the Builder Hub, Dashboard or API.
updated: 2026-11-17
---

Adaptive Bitrate Streaming (ABR) delivers your stream in several qualities, so every viewer gets the best picture their connection can carry. You send one high-quality stream; live transcoding makes the lower qualities in the cloud; the nanoStream Player moves between them by itself. This keeps viewers on phones, weak Wi-Fi or far-away networks playing instead of buffering.

## How it works

1. Your encoder sends one stream, the **original** (also called the passthrough).
2. Live transcoding turns it into up to three lower qualities. Each one is a **transcoding profile** with its own resolution, bitrate and frame rate.
3. The original and its transcodes form a [stream group](#/process/stream-groups) with one shared group ID.
4. The nanoStream Player loads the group, starts on a suitable quality and switches up or down as the viewer's bandwidth changes. Viewers don't see a reload; the switch happens in the background.

The list of qualities is called the **ladder**. A stream carries at most three extra qualities on top of the original.

> [!NOTE]
> ABR improves reach on variable networks. A single-bitrate stream without transcoding has the lowest latency but needs a stable viewer connection. Choose per use case; see [Latency & latency control modes](#/play/latency).

## The recommended ladder

For a 1080p source, the Builder Hub suggests this ladder by default:

| Quality | Resolution | Video bitrate | Role |
|---|---|---|---|
| Original (passthrough) | 1920×1080 | 4,500 kbps | Sent by your encoder; best quality for good connections |
| Top transcode | 1280×720 | 2,500 kbps | Good connections, a little lighter than the original |
| Middle | 854×480 | 1,000 kbps | Average Wi-Fi and 4G |
| Lowest | 640×360 | 400 kbps | Poor connections keep playing |
<!-- VERIFY: canonical ladder. Taken from the current Builder Hub ABR tool (builder.nanocosmos.net, suggestion for a 1080p source: 720p/2500, 480p/1000, 360p/400; encoder guidance "1080p at 4,500 kbps"). The older Dashboard docs use 1080p 3 Mbit/s → 720p 1600 → 480p 800 → 360p 400. The hub matches each rung to the closest profile the account actually offers, so the exact transcode bitrates depend on the account's profile list. 480p width (852 vs 854 vs 848) also varies across sources. -->

Adapt it to your content and audience:

| Your situation | Change |
|---|---|
| Phones on mobile data | Lighter lowest quality, around 300 kbps |
| Weak or far-away networks | Lowest quality at 240p, around 200 kbps |
| Sport or fast motion | About 25% more bitrate on every quality, 30 fps |
| Talking heads or slides | About 30% less bitrate |
| Large screens | Richer top transcode, e.g. 720p at 3,000 kbps |
| 720p source | 480p at 1,200 kbps, 360p at 600 kbps, 240p at 200 kbps |

Two rules always apply:

- Each profile's bitrate must be **lower than the original** and lower than the profile above it.
- A profile can't be larger than the original. Transcoding never upscales.

A profile that breaks these rules is not produced: the original plays, that quality stays missing.

### Encoder settings for ABR

Clean switching needs an encoder that sends RTMP (OBS, vMix, Wirecast, ffmpeg or hardware) or SRT, with:

- At least the size and bitrate of your top quality, for example 1080p at 4,500 kbps.
- H.264 video, AAC audio.
- A keyframe every 2 seconds, B-frames off, constant bitrate.

The full list is on [RTMP ingest & encoder settings](#/ingest/encoders).

![Builder Hub "Go live from your encoder" step showing the RTMP server, the stream key and the OBS settings hint](https://docs.nanocosmos.net/assets/images/abr-go-live-4855c30de2052a25e4e61ce3092655b4.webp "The go-live step repeats the rule: send at least your top quality, H.264 with AAC and a keyframe every 2 seconds.")

> [!IMPORTANT]
> Send ABR streams to the **transcoding ingest** `bintu-vtrans` (`rtmp://bintu-vtrans.nanocosmos.de/live`, or the stream-specific host the Dashboard shows). On `bintu-stream`, the original still plays but no transcodes are made. SRT ingest feeds the transcoder without extra settings.

## Set it up

ABR works on the free account. On a production account it must be enabled for your organisation; if it isn't, the Builder Hub reads *Adaptive Bitrate Streaming is not on your account yet.* and the Dashboard shows **Upgrade needed** under Enabled Packages. Ask your account team or [get support](#/help/support).

:::tabs
@tab Builder Hub
**Who can use it:** guest, free account, or production account with ABR enabled.

| Account | What happens |
|---|---|
| Guest | Works. The stream is a test stream on our demo account, with the qualities you pick. |
| Free account | Works. The stream is a new stream on your account. |
| Production account | Works when ABR is on for your organisation. If it isn't, the page reads *Adaptive Bitrate Streaming is not on your account yet.* |

Open https://builder.nanocosmos.net and go to **Build › Stream › Set up Adaptive Bitrate**.

1. **Who watches, and on what?** Describe your viewers in the box, for example *a live casino watched mostly on phones, in Europe and Latin America*. Click the needs that fit: **Phones on mobile data**, **Weak or far-away networks**, **Sport or fast motion**, **Talking heads or slides**, **Large screens, best quality**. Words you type switch matching needs on when you leave the box.
2. Under **Your encoder sends**, choose **1080p**, **720p** or **480p**.
3. **Suggested qualities.** Check the qualities on top of your original; each shows its size, bitrate and frame rate. Swap one from its list, **Remove** one, **Add a quality** (up to three), or **Suggest again**. Only qualities no bigger than your source are offered.

   ![Builder Hub Adaptive Bitrate Streaming tool with the viewer description, the 1080p source and three suggested qualities](https://docs.nanocosmos.net/assets/images/abr-describe-bd5445920c46a0bfe98af1115cbf7c87.webp "Describe your viewers and the hub suggests the ladder; swap, remove or add qualities before you create the stream.")

4. **Your stream.** Choose **Create a stream** and click **Create stream with 3 extra qualities** (the number follows your choice). The new stream is tagged `abr`. Or choose **Select existing stream** and click **Use this stream** next to a stream that already has ABR.
5. **Go live from your encoder.** Copy the **RTMP server** and **Stream name/key** into your encoder (OBS: **Settings › Stream › Service: Custom**) and start streaming. The badge changes from **Not live yet** to **Live**; the page checks every 5 seconds.
6. **Watch it adapt.** One adaptive player plays your stream, with every quality listed beside it: **Your original**, then each extra quality with its size, bitrate and frame rate.

**What you get:** a stream with up to three extra qualities plus your original. Viewers start on the best quality their connection carries, and the player moves up or down on its own. Embed it like any other stream; see [Embed the player on your website](#/play/embed).

To try other qualities, click **Start over with other qualities**. The next stream you create is a new one. The page remembers your stream, so if you leave and come back it opens on the go-live step again.

The Builder Hub sets extra qualities only when it creates a stream: an existing stream without them shows **No Adaptive Bitrate**. Create a new stream in the hub, or add profiles to the existing stream in the Dashboard.

<!-- VERIFY: Builder Hub Developer mode (shows the API calls behind each step) is hidden since 2026-10-29; mention it again here if it returns. -->
@tab Dashboard
**Who can use it:** free account or existing customer with ABR enabled, signed in at https://dashboard.nanostream.cloud.

**When you create a stream:** open https://dashboard.nanostream.cloud/stream/create. Live transcoding is on by default, with transcoding profiles pre-filled. Change or add profiles, then create the stream.

**On an existing stream:**

- A single stream shows the chip **Single Stream** under the stream overview header. Click the add-profile button at the bottom of the stream details to add a profile; the stream becomes a stream group.
- A stream group shows **Streamgroup (n Playouts)**. In the **Adaptive Bitrate (ABR) Stream Overview**, switch between the passthrough and the profiles in tabs, click **Add Profile** to add one, or edit and remove profiles. Editing shows the current and new profile side by side and asks you to confirm.

After changing profiles, restart the stream in your encoder so the new ladder is used.
<!-- VERIFY: whether profile edits on a live stream need a re-ingest. Documented for Live Processing changes; for transcoding profiles the docs don't say. -->

**What you get:** a stream group with the original and its transcodes. Point your encoder at the `bintu-vtrans` ingest URL the Dashboard shows.
@tab API
**Who can use it:** anyone with an API key of an organisation that has ABR enabled. The nanoStream REST API is also called the bintu API; hostnames and headers keep the bintu name.

1. List the qualities your account offers. The `name` is what you pass as a profile:

   ```bash
   curl https://bintu.nanocosmos.de/transcoding_profiles \
     -H 'x-bintu-apikey: YOUR_BINTU_API_KEY'
   ```

   Each entry has a `name` such as `vtrans2-1280x720x2000x30` and a `vtrans` object with `bitrate`, `fps`, `width` and `height`.

2. Create the stream with up to three transcodes:

   ```bash
   curl -X POST https://bintu.nanocosmos.de/stream \
     -H 'x-bintu-apikey: YOUR_BINTU_API_KEY' \
     -H 'content-type: application/json' \
     -d '{
       "tags": ["abr"],
       "transcodes": [
         { "profile": "vtrans2-1280x720x2000x30" },
         { "profile": "vtrans2-640x360x400x25" }
       ]
     }'
   ```

   The response contains the group ID (`streamgroup`) and the ingest details (`ingest.rtmp.url`, `ingest.rtmp.streamname`) for your encoder.

3. After going live, list every quality of the group:

   ```bash
   curl https://bintu.nanocosmos.de/stream/STREAM_ID/group \
     -H 'x-bintu-apikey: YOUR_BINTU_API_KEY'
   ```

   `playout.h5live` has one entry per quality, with its stream name and, once live, its resolution, bitrate and frame rate.

**What you get:** the group ID to give the player; see [Play an ABR stream](#/process/abr#play-an-abr-stream) below. More endpoints are in [nanoStream REST API](#/api/rest).
:::

## Play an ABR stream

Give the player the **group ID** and it loads all qualities itself:

```js
var config = {
  source: {
    group: {
      id: 'YOUR_STREAM_GROUP_ID',
      startQuality: 'medium' // optional: high, medium-high, medium, medium-low, low
    }
  }
};
```

For a secure organisation, add `security: { jwtoken: '<YOUR_JWT>' }` inside `group`. The player picks the switching rule for groups automatically; don't set `startIndex` or `options.adaption` next to `group`. Details are in [Player configuration reference](#/player/config).

On the Dashboard playout page, viewers' automatic mode is labelled **Auto**; open the quality list under the player to pick a quality manually. In code snippets, you can set the start quality per stream.

## What can go wrong

| Symptom | Likely cause | Fix |
|---|---|---|
| Only the original plays, no other qualities | Encoder sends to `bintu-stream` | Use the `bintu-vtrans` ingest URL from the Dashboard, restart the encoder |
| One quality is missing | Its bitrate is at or above the ingest bitrate, or its size is above the source | Lower the profile; keep the ladder strictly descending |
| Qualities drop out during the stream | Ingest bitrate or resolution fell below the ladder | Keep ingest stable and above the top profile |
| Player stays on low quality | Viewer bandwidth, or start quality set to `low` | Check `startQuality`; test on a faster connection |
| Switching stutters | Irregular keyframes | Keyframe every 2 s, B-frames off |
| Builder Hub: *Adaptive Bitrate Streaming is not on your account yet.* | ABR is off for your organisation | Ask your account team or [contact support](#/help/support) to switch it on |
| Builder Hub: *No extra qualities on this account yet.* | The account has no extra qualities switched on | Click **Ask us to turn them on** |
| Builder Hub: an existing stream shows **No Adaptive Bitrate** | The hub sets extra qualities only when it creates a stream | Create a new stream in the hub, or add profiles in the Dashboard |
| Builder Hub: *Waiting for your encoder.* stays | Wrong RTMP server or stream key | Check both; the page checks every 5 seconds |
| Builder Hub: the create button turns into **Try again** | Creating the stream failed; the error is shown under the button | Retry, or [get support](#/help/support) |

If the ingest host, profiles and ingest bitrate are all correct and transcodes are still missing, [contact support](#/help/support).

## Next steps

- [Stream groups](#/process/stream-groups)
- [RTMP ingest & encoder settings](#/ingest/encoders)
- [Player features: stream switching](#/player/features)
- [nanoStream Analytics overview](#/analytics/overview): check your viewers' playback quality

> [!TIP]
> **Try it in the Builder Hub:** the Adaptive Bitrate Streaming tool suggests a ladder for your audience and shows one player moving between the qualities. [Start for Free](https://builder.nanocosmos.net)
