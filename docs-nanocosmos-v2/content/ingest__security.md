---
id: ingest/security
title: Ingest security
description: Protect who can publish to your streams — encrypted ingest with RTMPS and SRT, and ingest webhooks that allow or reject every publish attempt.
updated: 2026-11-17
---

Ingest security decides who can send video into your streams and whether that video is encrypted on the way. nanoStream gives you two tools: encrypted ingest protocols, and an ingest webhook that your own backend answers before any stream goes live. To protect who can *watch*, see [Security overview](#/protect/overview).

## Encrypt the connection

Plain RTMP sends audio and video unencrypted. For any public, external or production setup, use an encrypted protocol:

| Protocol | Example | Encrypted |
|---|---|---|
| RTMP | `rtmp://bintu-stream.nanocosmos.de:1935/live/XXXXX-YYYYY` | No |
| RTMPS | `rtmps://bintu-stream.nanocosmos.de:1937/live/XXXXX-YYYYY` | Yes (TLS) |
| SRT | `srt://bintu-srt.nanocosmos.de:5000?streamid=push:XXXXX-YYYYY&...` | Yes |
| WHIP / nanoStream Webcaster | `https://bintu-webrtc.nanocosmos.de/p/webrtc?...` | Yes (HTTPS signalling, WebRTC media) |

For streams with live transcoding or Live Processing, RTMPS uses the transcoding host: `rtmps://bintu-vtrans.nanocosmos.de:1937/live`. All hosts and ports are on [Ingest overview](#/ingest/overview).

To switch an encoder from RTMP to RTMPS, change the scheme to `rtmps://` and the port to `1937`. The ports are not interchangeable.

> [!NOTE]
> If RTMPS fails while RTMP works, the encoder may not support RTMPS or TLS 1.2 and newer. Update the encoder and its system certificates.

## Control who can publish with a webhook

Your stream name is also the stream key. Treat it like a password and don't publish it. For real control, set an **ingest webhook**: before a stream goes live, nanoStream asks your backend whether this publish attempt is allowed. This is the recommended way to protect RTMP, RTMPS, SRT and WHIP ingest.

Use it for:

- your own authentication (passcodes, tokens, per-customer keys)
- per-stream access rules
- logging and auditing who published when
- business rules, for example a stream may only go live during a booked slot

::video[Ingest security: how to use webhooks](https://www.youtube.com/watch?v=M_chQzdc5m0)

### How it works

The webhook is synchronous and blocking. For each event, nanoStream sends an HTTP `POST` to your endpoint and waits for the answer:

| Your response | Result |
|---|---|
| `200 OK` | Publish allowed |
| `403 Forbidden` | Publish denied |
| Any other status | Request rejected |

| Event | When it fires | `call` value |
|---|---|---|
| `on_publish` | An encoder tries to start publishing | `publish` |
| `on_publish_update` | Periodically while the stream is published | `update_publish` |
| `on_publish_done` | Publishing ends | `publish_done` |

> [!WARNING]
> Because every stream start waits for your answer, a slow webhook slows down stream starts, and a webhook that is down blocks all ingest. Answer within 100–300 ms and monitor the endpoint.

### Request format

Requests use `Content-Type: application/x-www-form-urlencoded` with the event data in the body.

| Parameter | Events | Description |
|---|---|---|
| `call` | all | Event type: `publish`, `update_publish` or `publish_done` |
| `name` | all | Stream name, e.g. `XXXXX-YYYYY` |
| `app` | all | Application, typically `live` |
| `addr` | all | IP address of the publishing client |
| `clientid` | all | Client session ID |
| `time` | `update_publish` | Seconds since publishing started |
| `timestamp` | `update_publish` | Timestamp of the latest audio/video packet |
| `bytes_in` | `publish_done` | Total bytes received from the encoder |
| `bytes_out` | `publish_done` | Total bytes distributed to the CDN and clients |

### Pass your own parameters

Append parameters to the **stream name**, not to the server URL. nanoStream forwards them unchanged in the webhook body.

| Encoder style | What to enter |
|---|---|
| Server and stream key in separate fields | Server `rtmp://bintu-vtrans.nanocosmos.de/live`, stream key `XXXXX-YYYYY?passcode=your_passcode` |
| One combined URL | `rtmp://bintu-vtrans.nanocosmos.de/live/XXXXX-YYYYY?passcode=your_passcode` |
| SRT | Stream ID `push:XXXXX-YYYYY?passcode=your_passcode`, URL-encoded if your encoder needs it; see [SRT ingest](#/ingest/srt) |
| WHIP or Webcaster SDK | URL-encode the parameters into `stream_name`; see [WebRTC & WHIP ingest](#/ingest/whip) |

For the example above, your webhook receives:

```text
passcode=your_passcode&call=publish&name=XXXXX-YYYYY&app=live&addr=203.0.113.10&clientid=123456
```

### Set the webhook

You need the nanoAdmin role and a publicly reachable HTTPS endpoint. The webhook applies to your whole organisation.

**In the nanoStream Dashboard:** open the organisation overview at https://dashboard.nanostream.cloud/organisation/overview and click the edit icon next to the webhook field. You can set, change or delete it there.

**With the nanoStream REST API** (also called the bintu API — hostnames and headers keep the bintu name):

```bash
curl -X PUT https://bintu.nanocosmos.de/organisation/webhook \
  -H 'content-type: application/json' \
  -H 'x-bintu-apikey: YOUR_BINTU_API_KEY' \
  -d '{ "webhook": "https://your-server.example.com/hook" }'
```

### Example handler

A minimal webhook in Node.js that only lets streams with the right passcode go live:

```js
// Node.js 18+, no dependencies
import http from 'node:http';

const PASSCODE = process.env.INGEST_PASSCODE;

http.createServer((req, res) => {
  let body = '';
  req.on('data', (chunk) => { body += chunk; });
  req.on('end', () => {
    const p = new URLSearchParams(body);
    if (p.get('call') !== 'publish') {   // updates and publish_done: just acknowledge
      res.writeHead(200).end();
      return;
    }
    const ok = p.get('passcode') === PASSCODE;
    res.writeHead(ok ? 200 : 403).end();
  });
}).listen(8080);
```

Run it behind HTTPS (for example a reverse proxy) so nanoStream can reach it.

## Roles and API keys

Only nanoAdmin users can see the organisation's API key and change the webhook. nanoUser can manage streams but not these settings; nanoReadOnly can only view. See [Organisation, users & roles](#/tools/users-roles).

## What can go wrong

| Symptom | Likely cause | Fix |
|---|---|---|
| No stream can start; encoders report a publish error | Webhook endpoint down, unreachable or returning non-2xx | Check that it is running, publicly reachable over HTTPS and returns `200` |
| Stream starts slowly | Webhook answers slowly | Answer within 100–300 ms |
| `passcode` missing in the webhook body | Parameter added to the server URL instead of the stream name, or not URL-encoded for SRT/WHIP | Append it to the stream name; encode where needed |
| ffmpeg: `Publishing denyed by notify event handler` | Publish rejected (unknown stream name, or your webhook said no) | Check the stream name and your webhook's decision |

## Next steps

- [Security overview](#/protect/overview)
- [Playback tokens](#/protect/tokens)
- [Webhooks](#/api/webhooks)
- [Security best practices](#/protect/best-practices)
