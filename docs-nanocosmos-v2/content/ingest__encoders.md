---
id: ingest/encoders
title: RTMP ingest & encoder settings
description: Recommended encoder settings (codec, keyframes, B-frames, bitrate, audio) and step-by-step RTMP setup for OBS, vMix, Wirecast, ffmpeg and hardware encoders.
updated: 2026-11-17
---

RTMP is the default way to send a live stream to nanoStream, and almost every encoder supports it. This page gives you the settings that keep latency low and let [Adaptive Bitrate Streaming](#/process/abr) switch cleanly, then shows how to enter them in common encoders.

## What you need

- A stream and its ingest details: the **server** (for example `rtmp://bintu-stream.nanocosmos.de/live`) and the **stream key**, which is the stream name `XXXXX-YYYYY`. You get both in the Builder Hub, on the stream page of the nanoStream Dashboard, or from the nanoStream REST API.
- An encoder: software (OBS Studio, vMix, Wirecast, ffmpeg), hardware, or your browser with the [nanoStream Webcaster](#/ingest/webcaster).

> [!IMPORTANT]
> Copy the server exactly as the Builder Hub or Dashboard shows it. Streams with live transcoding or Live Processing use the transcoding ingest `bintu-vtrans`, sometimes with a stream-specific prefix. All hosts are listed on [Ingest overview](#/ingest/overview).

## Recommended settings

These settings work for single-bitrate streams and for ABR. Using them on every stream means you can turn on transcoding later without touching the encoder.

| Setting | Recommendation |
|---|---|
| Video codec | H.264 |
| Audio codec | AAC (LC) |
| Keyframe interval (GOP) | 2 seconds: 50 frames at 25 fps, 60 frames at 30 fps |
| B-frames | Off |
| Rate control | CBR (constant bitrate) |
| Frame rate | 25 or 30 fps, not 60 |
| Resolution | Up to 1080p. Prefer 720p for the lowest latency. Keep it constant during the stream. |
| Video bitrate | As low as possible, as high as necessary. Stay at or below 6 Mbps. |
| Tracks | One video track and one audio track |
<!-- VERIFY: B-frames. The support reference says B-frames must be disabled (and lists them as a cause of rejection); the old codec FAQ discusses B-frames for efficiency, and the SRT page recommends baseline profile. Wrote "Off". Confirm whether B-frames are rejected or only add latency. -->
<!-- VERIFY: "Stay at or below 6 Mbps" comes from the support reference ("bitrate must be ≤ 6 Mbps — higher values are rejected"). Public docs only say 4K "≤ 6 MBit/s". Confirm the hard limit. -->

### Bitrate by resolution

| Resolution | Medium quality | High quality |
|---|---|---|
| Up to 576p (e.g. 640×360, 720×576) | 300–500 kbps | 1,000 kbps and more |
| 720p (1280×720) | 600–1,000 kbps | 1,000–2,000 kbps and more |
| 1080p (1920×1080) | 2,000–3,000 kbps | 4,500 kbps, the recommended top quality of an ABR ladder |
<!-- VERIFY: sources disagree on bitrates. Live Encoding page: ≤576p 300–500 / ≥1000; 720p 600–1000 (low/medium), 1000–2000 kbps (high); 1080p ≥ 2–3 Mbps. Support reference: 720p 2–3 Mbps, 1080p 4–6 Mbps. Builder Hub ABR tool: send 1080p at 4,500 kbps. Table keeps the Live Encoding values and adds the Builder Hub ABR figure. -->

Choose the camera resolution you stream with, not higher, and never upscale. High-motion content needs more bitrate than talking heads. If many viewers are on mobile networks or public Wi-Fi, a stream well below 1,000 kbps (for example 500 kbps) plays more reliably, or use [ABR](#/process/abr) so each viewer gets a quality their connection carries.

> [!TIP]
> For ABR, send at least the size and bitrate of your top quality, for example 1080p at 4,500 kbps. Each transcoded quality must be lower than what you send.

### Estimating traffic

Traffic grows with the bitrate you send and the bitrate every viewer receives: `bitrate (kbps) × 3600 / 8 = MB per hour`. For example, 1,000 kbps is about 450 MB per hour, per viewer. The free account includes 50 GB of traffic every month.

## OBS Studio

1. Open **Settings → Stream**.
2. Set **Service** to **Custom**.
3. Paste the **Server** (for example `rtmp://bintu-vtrans.nanocosmos.de/live`) and the **Stream Key** (`XXXXX-YYYYY`) from the Builder Hub or Dashboard.
4. Open **Settings → Output** and set **Output Mode** to **Advanced**.
5. On the **Streaming** tab, choose the x264 encoder or a hardware encoder (NVENC, QuickSync), set **Rate Control** to **CBR**, set the **Bitrate**, and set **Keyframe Interval** to `2`.
6. Open **Settings → Video** and set the output resolution and frame rate (25 or 30 fps).
7. Click **Start Streaming**, then check the stream page in the Builder Hub or Dashboard to confirm the stream is live.

OBS also lists nanoStream as a built-in service (`nanoStream Cloud / bintu`). The built-in entry uses the default ingest; for transcoding streams, use **Custom** with the server the Dashboard gives you.
<!-- VERIFY: exact label of the OBS built-in service entry (old docs: "Other… → nanoStream Cloud/bintu") and which server it uses. -->

## vMix and Wirecast

vMix and Wirecast both support custom RTMP destinations. In the encoder's streaming or output settings, add a custom RTMP destination and fill in:

| Encoder field | Value |
|---|---|
| URL / server / address | The ingest server from the Dashboard, e.g. `rtmp://bintu-vtrans.nanocosmos.de/live` |
| Stream / stream name / stream key | Your stream name, e.g. `XXXXX-YYYYY` |
| Username / password | Leave empty. nanoStream does not use RTMP logins; protect ingest with a [webhook](#/ingest/security) instead. |

Then apply the [recommended settings](#/ingest/encoders#recommended-settings): H.264, AAC, keyframe every 2 seconds, CBR. vMix can also send SRT; see [SRT ingest](#/ingest/srt).
<!-- VERIFY: no nanocosmos source documents vMix or Wirecast menus. Kept to generic field names on purpose. -->

## ffmpeg

ffmpeg sends a file or capture device over RTMP without a user interface. Use it for quick tests or server-side automation. Replace `XXXXX-YYYYY` with your stream name:

```bash
STREAM_KEY=XXXXX-YYYYY
ffmpeg -re -i input.mp4 \
  -c:v libx264 -preset veryfast -tune zerolatency -g 50 -b:v 1000k \
  -c:a aac -b:a 128k \
  -f flv rtmp://bintu-stream.nanocosmos.de/live/$STREAM_KEY
```

`-g 50` sets a keyframe every 2 seconds at 25 fps. `-tune zerolatency` turns off B-frames and look-ahead in x264. Add `-r 25` if your input runs at another frame rate.

For an ABR stream, send to the transcoding ingest and give it enough quality to feed every transcoded rendition, for example 1080p:

```bash
ffmpeg -re -i input.mp4 \
  -s 1920x1080 -r 25 -g 50 -b:v 4500k \
  -c:v libx264 -preset veryfast -tune zerolatency -pix_fmt yuv420p \
  -c:a aac -b:a 128k \
  -f flv rtmp://bintu-vtrans.nanocosmos.de/live/XXXXX-YYYYY
```

If the server answers `Publishing denyed by notify event handler`, the stream name was rejected: unknown, disabled, already in use, or refused by your ingest webhook. Check the stream in the Dashboard; it is not an ffmpeg problem.

## Hardware encoders

Any hardware encoder that sends RTMP, RTMPS, SRT or WHIP works, for example from Osprey, Videon, Teradek or JVC. Enter the ingest server and stream name from the Dashboard and apply the recommended settings.

For example, on an **Osprey Talon**:

1. Open the device's web interface and go to **Output → Upstream Protocol**.
2. Pick a protocol:
   - **RTMP:** select **nanocosmos (RTMP)** or **RTMP/RTMPS**, enter the server as **Destination URL** and the stream name as **Stream Key**.
   - **SRT:** select **TS over SRT**, **SRT Mode** caller, address `bintu-srt.nanocosmos.de`, port `5000`. Set the stream ID as described on [SRT ingest](#/ingest/srt).
   - **WHIP:** select **nanocosmos WHIP** and enter the stream name as **Stream Key**.
3. Configure the video source, resolution and bitrate, then click **Actions → Start**.

## What can go wrong

| Symptom | Likely cause | Fix |
|---|---|---|
| Connects, then drops at once | Bitrate too high, unsupported codec (H.265), or B-frames | H.264 + AAC, bitrate ≤ 6 Mbps, B-frames off |
| High latency | Long keyframe interval or B-frames | Keyframe every 2 s, B-frames off |
| Buffering for viewers | Bitrate higher than viewers' connections carry | Lower the bitrate or turn on [ABR](#/process/abr) |
| Lower bitrate than configured | Camera delivers fewer frames than reported (often in low light or under CPU load) | Check the real frame rate of the source |
| ABR qualities missing | Encoder sends to `bintu-stream`, or sends less than the top quality | Use the `bintu-vtrans` server, raise the bitrate |

## Next steps

- [Adaptive Bitrate Streaming & live transcoding](#/process/abr)
- [SRT ingest](#/ingest/srt)
- [Ingest security](#/ingest/security)
- [Stream from your own encoder and embed the player](#/gs/first-stream)

> [!TIP]
> **Try it in the Builder Hub:** choose **Your own encoder** in Instant Live Stream to get a server and stream key, then watch the latency and bitrate measured live. [Start for Free](https://builder.nanocosmos.net)
