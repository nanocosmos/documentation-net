---
id: process/restream
title: Restream to YouTube, Facebook & other platforms
description: Forward your nanoStream live stream to YouTube Live, Facebook Live or another RTMP destination with a push URL, and avoid the common pitfalls.
updated: 2026-11-17
---

Restreaming forwards your live stream from nanoStream to another platform, such as YouTube Live or Facebook Live, while your own viewers keep watching with ultra-low latency. You set a **push URL** on the stream, and nanoStream sends the broadcast on to that destination. Your encoder still sends only one stream.

## How it works

- Each stream has **one** push URL. nanoStream forwards the stream to it whenever the stream is live.
- The push URL is an RTMP URL that includes the destination's stream key.
- For a [stream group](#/process/stream-groups), set the push URL on the **last transcode** of the group, not on the passthrough. A push URL on the passthrough or a middle member does not produce the restream.
- You set the push URL with the nanoStream REST API, also called the bintu API (hostnames and headers keep the bintu name).
<!-- VERIFY: brief says the Dashboard manages "push targets". No source documents a Dashboard UI for push URLs; only the API is documented here. Add Dashboard steps if the UI exists. -->

> [!IMPORTANT]
> The API call takes the **stream ID** (a UUID), not the stream name (`XXXXX-YYYYY`) your encoder publishes to. These two are easy to mix up.

## Set a push URL

```bash
curl -X PUT https://bintu.nanocosmos.de/stream/YOUR_BINTU_STREAM_ID/push_url \
  -H 'x-bintu-apikey: YOUR_BINTU_API_KEY' \
  -H 'content-type: application/json' \
  -d '{ "url": "<DESTINATION_RTMP_URL>" }'
```

Only `<DESTINATION_RTMP_URL>` changes between platforms.

## YouTube Live

1. In YouTube Studio, open your live stream's encoder settings and copy the **stream URL** and the **stream key**.
2. Join them into one URL: `<stream URL>/<stream key>`. For example `rtmp://a.rtmp.youtube.com/live2` and `aaaa-bbbb-cccc-dddd` become `rtmp://a.rtmp.youtube.com/live2/aaaa-bbbb-cccc-dddd`.
3. Set it as the push URL with the call above.
4. Start your stream. It appears on YouTube after YouTube's own processing delay.

> [!WARNING]
> nanoStream resolves the destination host to an IP address when you set the push URL and keeps that address. YouTube's ingest hosts change their IP addresses from time to time, so a restream that worked can stop later. Set the push URL again before each event (or on a schedule) so the host is resolved fresh.

## Facebook Live

Facebook only accepts RTMPS. nanoStream handles the RTMPS connection for you through a local relay address. Instead of Facebook's own URL (`rtmps://live-api-s.facebook.com:443/rtmp/`), use `rtmp://127.0.0.1:8443/rtmp/` followed by your Facebook stream key:

```bash
curl -X PUT https://bintu.nanocosmos.de/stream/YOUR_BINTU_STREAM_ID/push_url \
  -H 'x-bintu-apikey: YOUR_BINTU_API_KEY' \
  -H 'content-type: application/json' \
  -d '{ "url": "rtmp://127.0.0.1:8443/rtmp/YOUR_FACEBOOK_STREAM_KEY" }'
```

Get the stream key from Facebook's live streaming setup. Pushing directly to Facebook's real RTMPS URL does not work with this mechanism.

## Other platforms

Any destination that accepts RTMP can work the same way: set its full RTMP URL including the stream key as the push URL. Test it before a live event.
<!-- VERIFY: only YouTube and Facebook are documented. The support reference says to confirm the generic mechanism for other platforms; RTMPS destinations other than Facebook are not covered. -->

## YouTube and Facebook at the same time

One stream has one push URL, so a single stream can't restream to two platforms at once. Options:

- Send a second output from your encoder directly to the second platform.
- Use a separate restreaming service for the second destination.

## What can go wrong

| Symptom | Likely cause | Fix |
|---|---|---|
| Restream never starts | Stream name used instead of stream ID | Use the stream ID (UUID) in the API path |
| Restream of an ABR stream never starts | Push URL set on the passthrough | Set it on the last transcode of the group |
| YouTube worked, then stopped | YouTube's ingest IP changed | Set the push URL again |
| Facebook rejects the stream | Facebook's RTMPS URL used directly | Use `rtmp://127.0.0.1:8443/rtmp/<stream key>` |
| Wrong picture quality on the platform | Push URL on a lower transcode | Check which member carries the push URL |

If the push URL is set correctly on the right member and the restream still fails, [contact support](#/help/support).

## Next steps

- [Stream groups](#/process/stream-groups)
- [nanoStream REST API](#/api/rest)
- [Live Processing](#/process/live-processing)
