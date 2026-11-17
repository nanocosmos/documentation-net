---
id: help/troubleshooting
title: Troubleshooting
description: Find your symptom, run the checks in order, and apply the fix: ingest failures, slow start, buffering, player errors, tokens, ABR, MOQ and more.
updated: 2026-11-17
---

Find the symptom that matches what you see, then work through the checks in order. The first check is usually the most common cause. If the problem remains, [contact support](#/help/support) with the details listed at the end of this page.

## Before you start

A few tools make every check below faster:

| Tool | What it tells you |
|---|---|
| nanoStream Dashboard → stream overview | The stream's state (`created`, `live`, `ended`), its ingest URL and stream name |
| Hosted demo player | Whether the stream plays on its own, outside your page or app |
| Analytics dashboard → Troubleshooting | Ingest publishes, frame delay, alerts and playouts per stream |
| nanoStream Diagnostics Agent Skill | Stream state, real keyframe interval, codec and bitrate, read from the live stream |
| Browser developer console | Player errors and warnings on your own page |

### Test the stream in the demo player

The hosted demo player separates platform problems from integration problems. Replace `XXXXX-YYYYY` with your stream name:

```text
https://demo.nanocosmos.de/nanoplayer/release/nanoplayer.html?group.id=XXXXX-YYYYY
```

If your organisation uses secure playback, add a valid token. With `group.id`, the parameter must be `group.security.jwtoken`, otherwise the player ignores the token:

```text
https://demo.nanocosmos.de/nanoplayer/release/nanoplayer.html?group.id=XXXXX-YYYYY&group.security.jwtoken=<YOUR_JWT>
```

- **Plays in the demo player, not on your page:** the problem is in your integration. Check your player config and the console.
- **Doesn't play in either:** the problem is upstream. Check that the stream is live and that ingest works.

### Let an AI agent run the checks

The **nanoStream Diagnostics** Agent Skill runs the same first checks the nanocosmos support team uses, with your own organisation's API key. It reports whether a stream is really live (not just marked live), measures the actual keyframe interval, codec, resolution and bitrate the encoder is sending, and reads the stream's ABR setup. See [Build with AI](#/gs/build-with-ai) to install it.

> [!NOTE]
> Analytics shows times in UTC. Convert your local time before you compare it with Analytics data.

## Encoder can't connect or publishing is rejected

The encoder reports "connection refused", "publish failed" or a similar error, and the stream never goes `live`.

1. **Check your ingest webhook, if you set one up.** The platform calls your webhook on every publish attempt and only accepts the stream when the webhook answers with HTTP 2xx. If your webhook service is down, unreachable or blocked by a firewall, every publish is rejected. See [Ingest security](#/ingest/security).
2. **Copy the ingest URL and stream name again** from the nanoStream Dashboard or the Builder Hub. Don't type them by hand or reuse values from an older project.
3. **Check host, protocol and port.** Streams with live transcoding use a different host than passthrough streams.

   | Protocol | Host | Port |
   |---|---|---|
   | RTMP, passthrough | `rtmp://bintu-stream.nanocosmos.de/live` | 1935 (TCP) |
   | RTMPS, passthrough | `rtmps://bintu-stream.nanocosmos.de/live` | 1937 (TCP) |
   | RTMP, with transcoding | `rtmp://bintu-vtrans.nanocosmos.de/live` | 1935 (TCP) |
   | RTMPS, with transcoding | `rtmps://bintu-vtrans.nanocosmos.de/live` | 1937 (TCP) |
   | SRT | `bintu-srt.nanocosmos.de` | 5000 (UDP) |
   | WebRTC | `bintu-webrtc.nanocosmos.de` | 443 (TCP) |

   RTMP and RTMPS ports are not interchangeable. The Dashboard may show a configuration-specific `bintu-vtrans` subdomain for transcoded streams; use exactly what it shows.
4. **Check encoder settings.** Send H.264 video and AAC audio, keep the bitrate at or below 6 Mbps, and disable B-frames.
5. **Check the network path.** From the encoder's network, test that the ingest port is reachable. SRT needs outbound UDP on port 5000, which many firewalls block. See [Network diagnostics](#/help/network).
6. **For RTMPS certificate errors,** make sure your encoder supports RTMPS and TLS 1.2 or later, and that the system certificates are current.

| Symptom | Likely cause | Fix |
|---|---|---|
| "Connection refused" | Wrong host or port | Copy the ingest URL from the Dashboard |
| "Invalid stream key" | Wrong stream name | Copy the stream name exactly |
| Connects, then drops at once | Bitrate too high or unsupported codec | H.264 + AAC, at most 6 Mbps |
| SRT fails, RTMP works | UDP port 5000 blocked | Open UDP 5000 or use RTMP |
| RTMPS fails, RTMP works | TLS not supported by the encoder | Update the encoder |
| Encoder connects, stream stays `created` | Publishing to a different stream name | Check the stream name |

See [Ingest overview](#/ingest/overview) and [RTMP ingest & encoder settings](#/ingest/encoders).

## A stream was live and then stopped

1. **Check that the encoder is still broadcasting.** This is the most common cause. In OBS, the button should read **Stop Streaming**. For hardware encoders, check power, network and status lights.
2. **Compare the stream name and ingest URL** with the values in the Dashboard.
3. **Check your ingest webhook,** if you have one. It runs on every reconnect, not only on the first publish, so a webhook that starts failing mid-session stops the stream from reconnecting.
4. **If the stream pushes to another stream or platform,** check the target as well. See [Restream](#/process/restream).
5. **Check Analytics** for alerts on that stream, such as inactive ingest or continuous restarts. See [Alerts](#/analytics/alerts).

> [!IMPORTANT]
> A stream that looks fine now can still have failed earlier. When you report a past incident, give the exact time window with its time zone.

## Several streams are down at the same time

1. **Check your ingest webhook first.** One failing webhook endpoint blocks ingest for every stream of your organisation, and from the outside this looks like a platform outage. Make sure your webhook service runs, is reachable, and answers HTTP 200.
2. **Check whether the affected streams share something:** one encoder, one studio network, one location.
3. **If streams from one location buffer or drop while others are fine,** a network path between that location and the platform may be degraded. Republish the affected streams one at a time, with a short wait between each. Reconnecting can route the encoder over a healthy path.
4. **Contact support immediately** with the stream names, the time window in UTC and the encoder location. Several streams down is always urgent.

## The stream takes several seconds to start

The stream plays normally once it runs, but viewers wait more than a few seconds for the first picture.

1. **Check the keyframe interval in your encoder.** A player can only start at a keyframe, so the keyframe interval is the worst-case wait. Set it to 2 seconds. In OBS: **Settings → Output → Output Mode: Advanced → Streaming → Keyframe Interval** = `2`. Encoders that count in frames need frame rate × 2 (`60` at 30 fps, `50` at 25 fps).
2. **Avoid "auto" keyframe modes.** They often produce much longer intervals than you expect.
3. **Stop and restart the broadcast.** The new interval applies only to a new publishing session.
4. **Still slow at 2 seconds?** Check whether it affects all viewers or only some, and continue with the next section.

To measure what the encoder really sends, use the Diagnostics Agent Skill or ask support. See [RTMP ingest & encoder settings](#/ingest/encoders) and [Player features](#/player/features) for fast start.

## Buffering, freezing or stuttering

First answer one question: **does it happen on all players, or only on some?**

- **All players:** the cause is on the ingest side. Check the encoder settings, its CPU load and the upload connection. Look at the ingest bitrate and frame delay in Analytics.
- **Some players:** the cause is on the viewer side. Check those viewers' network (Wi-Fi, mobile, VPN), location and device.

Then:

1. Test the stream in the demo player (see [Before you start](#/help/troubleshooting#before-you-start)).
2. Open the browser console on the affected page and note any errors or warnings.
3. Check the stream in **Analytics → Troubleshooting** for the time window.
4. If viewers have variable connections, add an ABR ladder. See [Adaptive Bitrate Streaming](#/process/abr).

## Latency is higher than expected

1. Set the keyframe interval to 2 seconds and disable B-frames.
2. Use CBR and keep the bitrate well within your upload bandwidth.
3. Check the player's latency control mode. See [Latency & latency control modes](#/play/latency).
4. Keep in mind that ABR trades a little latency for smoother playback on variable networks.

## The player shows an error code

The player only fires `onError` after its own reconnect and media-recovery attempts have run out. Many short interruptions never reach `onError`; they show up as `onWarning` and an `onPause` with reason `reconnectionimminent` while the player recovers on its own.

| Codes | What it usually means | What to do |
|---|---|---|
| `2001`–`2005` | Stream not found, stopped or no data | Check that the stream is live, then retry |
| `1005` | Autoplay blocked; playback needs a user gesture | Start playback from a click or tap, or start muted |
| `1007`, `1009` | Playback suspended by the OS, or page was hidden at load | Retry on `visibilitychange` or after the interruption |
| `3xxx` | Media, decode or buffer error | Retry with a delay; if it keeps coming back, check the source encoding |
| `4001`–`4006`, `41xx`, `4500`, `4503` | Connection or server error | Retry with a growing delay and a maximum number of attempts |
| `4900`–`4904` | Token invalid or expired | Get a fresh token before retrying |
| `5001`–`5010` | Setup or config error | Fix the player config; `5002` means the browser isn't supported |

Don't call `play()` again from inside your `onError` handler. Store the code, decide in `onPause`, cap the number of retries, and reset your counter in `onPlay`. The full list is in [Events & error codes](#/player/events-errors).

## A secure stream doesn't play

1. **Check whether your organisation uses secure playback.** It's an organisation-wide setting. If it's off, tokens are ignored; if it's on, every stream needs one.
2. **Check that the token is still valid.** Decode it and compare the expiry with the current time. Sync your server clock with NTP.
3. **Check the token's scope and parameter name.** The token must cover the stream (or group) you play. In URLs that use `group.id`, pass it as `group.security.jwtoken`.
4. **Create tokens on your server,** never in client-side code, and request a new one before the old one expires.

See [Playback tokens](#/protect/tokens) and [Security best practices](#/protect/best-practices).

## Only one quality plays (ABR renditions missing)

The original (passthrough) quality plays, but the transcoded qualities are missing. This is a configuration issue, not a token or player issue.

1. **Check the ingest host.** Streams with transcoding must be sent to the `bintu-vtrans` ingest URL from the Dashboard. If the encoder sends to `bintu-stream`, only the passthrough exists. In the stream object from the REST API, `ingest.rtmp.url` shows the host your encoder must use.
2. **Check the profile ladder.** Each transcoding profile's bitrate must be lower than the ingest bitrate and lower than the profile above it. A profile above the real ingest bitrate, or one that upscales the resolution, isn't produced.
3. **Check that the ingest is stable** and above the top profile, with regular keyframes.
4. **Check whether you configured renditions at all.** A single stream with Live Processing also runs on `bintu-vtrans`, but has only one playout entry. That's expected.

See [Adaptive Bitrate Streaming & live transcoding](#/process/abr) and [Stream groups](#/process/stream-groups).

## A problem appears only with MOQ (or only without it)

MOQ is the primary playback technology, with automatic fallback to H5Live over WebSocket/MSE when a browser or network doesn't support it.

1. **Compare with MOQ off.** Set `playback.enableMediaOverQuic: false` in the player config, or add `&playback.enableMediaOverQuic=false` to the demo player URL. Note whether the symptom changes.
2. **Note the environment:** browser and exact version, OS and version, device model.
3. **Check browser support.** On browsers without MOQ support, the player already uses H5Live, so MOQ can't be the cause there. See [Playback technologies](#/play/technologies).
4. **For custom server entries,** each `h5live.server` entry needs a `webtransport` URL. Without it, that entry plays over WebSocket/MSE.
5. **Report it** with the stream name, the on/off comparison, the environment and the time window. Turning MOQ off is a diagnostic step, not a fix.

## Poor video or audio quality

1. Check the ingest bitrate in Analytics. An unstable ingest bitrate points to the encoder or its upload.
2. Use H.264 video and AAC audio, a 2-second keyframe interval and no B-frames.
3. Choose a resolution and bitrate that fit your content and upload. Don't upscale.
4. For audio problems, check the AAC settings and sample rate.
5. If only some viewers see low quality, they may be on a lower ABR rendition because of their connection.

See [RTMP ingest & encoder settings](#/ingest/encoders).

## Webcaster: camera, microphone or browser streaming problems

1. Check the browser's camera and microphone permissions (look for a blocked icon in the address bar).
2. Make sure no other application or browser tab is using the camera.
3. Serve the page over HTTPS. WebRTC requires it.
4. Use Chrome or Edge for the most reliable WebRTC support.
5. Check that a firewall or VPN isn't blocking WebRTC traffic. Try another network to confirm.

**Lagging or stuttering on all viewers** usually starts in the browser that is sending: the bitrate is too high for the upload, the CPU is overloaded, or the camera delivers an unstable frame rate. Start low (around 600 kbit/s at 640×480) and raise the settings step by step.

| Source | Suggested bitrate |
|---|---|
| Webcam, 640×480 | 400–800 kbit/s |
| Webcam, 720p | 1000–1500 kbit/s |
| Screen share | 1000–2000 kbit/s |
| Camera, 1080p | 2000–3000 kbit/s |

See [Webcaster guides](#/webcaster/guides).

## Captions don't appear

| Problem | Likely cause | Fix |
|---|---|---|
| No captions | Feature not enabled for the organisation | Check **Enabled Packages** in the Dashboard organisation page |
| Settings don't apply | Stream wasn't restarted | Stop and restart the stream after changing caption settings |
| Wrong language | Wrong source language | Correct the source language in the caption settings |
| Captions arrive but aren't shown | No caption display in your player integration | Add caption handling to your page or player |

See [AI Live Captions & translations](#/exp/captions) and [AI Live Captions API](#/exp/captions-api).

## A corporate network blocks streaming

nanocosmos uses geo-load-balanced DNS, so hostnames resolve to different IP addresses depending on location. Allow traffic by domain name, not by IP address. The simplest rule allows `*.nanocosmos.de` and `*.nanostream.cloud`. See [Global delivery & nanoStream CDN](#/play/delivery) for the per-service list, and [Network diagnostics](#/help/network) to test the path.

## You can't log in or a stream is missing in the Dashboard

1. Clear the browser cache and cookies, or try a private window.
2. Check that you're in the right organisation. Streams belong to one organisation.
3. Check your role. Some actions need admin rights. See [Organisation, users & roles](#/tools/users-roles).
4. Use **Forgot password** on the sign-in page if needed.

## The REST API returns 401 or 403

1. Check that the API key belongs to the organisation that owns the stream. A valid key for a different organisation is rejected.
2. Check the header name and request format. See [APIs & SDKs overview](#/api/overview).
3. Never put an API key in client-side code. For services and dashboards, use an expiring access token instead.

## Still stuck?

Contact support with:

- the stream name(s) and your organisation
- the exact time window, with time zone
- what you see (error message or code) and what you expected
- where it happens: page URL, player version, browser and OS
- the steps you already tried, and network diagnostics if the network is involved

See [Get support](#/help/support).

## Next steps

- [Network diagnostics](#/help/network)
- [Events & error codes](#/player/events-errors)
- [Alerts, monitoring & email notifications](#/analytics/alerts)
- [Build with AI](#/gs/build-with-ai)
