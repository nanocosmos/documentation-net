---
id: ingest/whip
title: WebRTC & WHIP ingest
description: Publish to nanoStream with WebRTC over WHIP — the endpoint, required parameters, encoder settings and how to pass custom publish parameters.
updated: 2026-11-17
---

WHIP (WebRTC-HTTP Ingest Protocol) is a standard way to start a WebRTC broadcast with plain HTTP. Your encoder or app sends its offer to a URL and gets an answer back; then the media flows over WebRTC. Use WHIP when your encoder or camera supports it, or when you build your own WebRTC sender. To stream from a browser without writing code, use the [nanoStream Webcaster](#/ingest/webcaster), which uses the same endpoint.

## How WHIP works

1. The client (encoder, camera or app) sends an HTTP `POST` with its SDP offer to the WHIP endpoint.
2. The endpoint answers `201 Created` with the SDP answer in the body.
3. The WebRTC connection is set up and media starts flowing. The endpoint can pass ICE server configuration in `Link` headers.

The nanoStream WHIP endpoint creates and deletes broadcast resources and receives the media. It forwards your stream into the platform over RTMP, so from then on it behaves like any other ingest: transcoding, Live Processing and playback work the same way.

## Endpoint and parameters

```text
https://bintu-webrtc.nanocosmos.de/p/webrtc
```

Add these query parameters. Both are required:

| Parameter | Value |
|---|---|
| `stream_name` | Your stream name, e.g. `XXXXX-YYYYY` |
| `stream_url` | The RTMP ingest the stream is forwarded to, e.g. `rtmp://bintu-stream.nanocosmos.de/live` |

A full request looks like this:

```http
POST https://bintu-webrtc.nanocosmos.de/p/webrtc?stream_name=XXXXX-YYYYY&stream_url=rtmp://bintu-stream.nanocosmos.de/live
Content-Type: application/sdp

<SDP offer>
```

The endpoint does not require a bearer token. Control who can publish with an [ingest webhook](#/ingest/security).
<!-- VERIFY: for streams with live transcoding or Live Processing, should stream_url point to rtmp://bintu-vtrans.nanocosmos.de/live (or the stream-specific vtrans host)? The WHIP doc only shows bintu-stream; the webhook doc shows bintu-vtrans for RTMP. -->
<!-- VERIFY: Content-Type header. The source says the SDP offer goes in the body but doesn't name the header; application/sdp is what the WHIP spec requires. -->

## Encoder settings

| Setting | Value |
|---|---|
| Video codec | H.264 (required) |
| Audio codec | Opus (required) |
| Resolution | 1280×720 |
| Frame rate | 25 fps |
| Bitrate | 2 Mbps |
| Keyframe interval | 2 seconds (GOP = frame rate × 2) |

In OBS, the keyframe interval is under **Settings → Output** (Output Mode **Advanced**) **→ Streaming → Keyframe Interval**.

## Set up a WHIP encoder

1. Create a stream in the Builder Hub or the nanoStream Dashboard, or with the nanoStream REST API, and copy its stream name. You can also reuse a stream in state `created` or `ended`.
2. In your encoder, choose WHIP as the output protocol.
3. Enter the URL with your stream name:
   ```text
   https://bintu-webrtc.nanocosmos.de/p/webrtc?stream_name=XXXXX-YYYYY&stream_url=rtmp://bintu-stream.nanocosmos.de/live
   ```
4. Apply the encoder settings above and start streaming.
5. Check the stream page in the Builder Hub or Dashboard: the stream goes live like an RTMP stream.

Some hardware encoders have a nanocosmos WHIP preset. On an Osprey Talon, for example, select **nanocosmos WHIP** under **Output → Upstream Protocol** and enter the stream name as the stream key.

## Custom publish parameters

You can append your own arguments to the stream name, such as `?passcode=abc&tenant=42`. nanoStream passes them unchanged to your [ingest webhook](#/ingest/security), where you can check them before the stream is allowed to go live.

Because the stream name is itself a query parameter of the WHIP URL, URL-encode the arguments:

```text
https://bintu-webrtc.nanocosmos.de/p/webrtc?stream_name=XXXXX-YYYYY%3Fpasscode%3Dabc%26tenant%3D42&stream_url=rtmp://bintu-stream.nanocosmos.de/live
```

Unencoded arguments are read as separate WHIP parameters and never reach your webhook. The same rule applies to the Webcaster SDK, which does not encode for you:

```js
streamName: 'XXXXX-YYYYY' + encodeURIComponent('?passcode=abc&tenant=42')
```

## Network requirements

WebRTC uses TCP 443 for API calls, port 80 for TURN (UDP and TCP) and UDP ports 40000–50000 for media. See [Ingest overview](#/ingest/overview) for all ports.

## What can go wrong

| Symptom | Likely cause | Fix |
|---|---|---|
| Request rejected | `stream_name` or `stream_url` missing | Add both parameters |
| Connects, no picture or sound | Wrong codecs | Send H.264 video and Opus audio |
| Webhook doesn't get your parameters | Arguments not URL-encoded | Encode them, see above |
| Signalling works, media never arrives | UDP blocked by a firewall | Open UDP 40000–50000 and TURN on port 80 |

## Next steps

- [Stream from the browser](#/ingest/webcaster)
- [Ingest security](#/ingest/security)
- [Ingest overview](#/ingest/overview)
- [nanoStream Webcaster: getting started](#/webcaster/overview)
