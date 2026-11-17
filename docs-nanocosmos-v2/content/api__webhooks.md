---
id: api/webhooks
title: Webhooks
description: Use a custom ingest webhook to approve or reject every publish attempt from your own backend, and get ingest start, update and end events.
updated: 2026-11-17
---

A custom webhook sends every publish attempt on your organisation to an HTTPS endpoint you run. Your endpoint decides, at that moment, whether the stream may go live. Use it for custom authentication, per-stream access rules, logging and auditing, or any business rule that must hold before a stream starts.

## How it works

The webhook is **synchronous and blocking**: the platform waits for your answer before it accepts the stream.

1. An encoder starts publishing to a stream of your organisation.
2. The platform sends an HTTP `POST` to your webhook URL with the publish details.
3. Your endpoint answers `200 OK` to allow, or `403 Forbidden` to deny.
4. While the stream is live, the platform sends periodic update calls. When the ingest ends, it sends a final call with byte counts.

| HTTP response from your endpoint | Result |
|---|---|
| `200 OK` | Publish allowed |
| `403 Forbidden` | Publish denied |
| Any other status | Publish rejected |

> [!WARNING]
> Because the call blocks, a slow endpoint slows down every stream start. Answer quickly; 100–300 ms is the recommended target. An endpoint that is down or unreachable rejects all ingest for your organisation.

The webhook protects **ingest**. To protect **playback**, use [Playback tokens](#/protect/tokens) and [nanoStream Guardian](#/protect/guardian).

## Before you start

- A nanocosmos account with the **nanoAdmin** role. Only admins can set the webhook (see [Organisation, users & roles](#/tools/users-roles)).
- Your organisation API key if you configure it via the API.
- A publicly reachable HTTPS endpoint.

## Set the webhook

### In the nanoStream Dashboard

1. Open the organisation overview page: https://dashboard.nanostream.cloud/organisation/overview.
2. Click the edit icon at the end of the webhook field.
3. Enter your HTTPS URL and save. To remove the webhook, delete the value.

### With the REST API

```bash
curl -X PUT "https://bintu.nanocosmos.de/organisation/webhook" \
  -H "content-type: application/json" \
  -H "X-BINTU-APIKEY: $BINTU_API_KEY" \
  -d '{ "webhook": "https://your-server.example.com/hook" }'
```

| Body field | Description |
|---|---|
| `webhook` | Your publicly reachable HTTPS endpoint |

The webhook applies to all streams of the organisation.

## Events

| Event | `call` value | When |
|---|---|---|
| `on_publish` | `publish` | An encoder tries to start ingest. Your answer decides whether it may. |
| `on_publish_update` | `update_publish` | Periodically while the ingest runs |
| `on_publish_done` | `publish_done` | The ingest has ended |

## Request format

Every call is an HTTP `POST` with:

- Header `Content-Type: application/x-www-form-urlencoded`
- A URL-encoded body with the event data

### Parameters in every call

| Parameter | Description | Example |
|---|---|---|
| `call` | Event type | `publish`, `update_publish`, `publish_done` |
| `name` | Stream name | `XXXXX-YYYYY` |
| `app` | Publishing application | `live` |
| `addr` | Client IP address of the encoder | `203.0.113.10` |
| `clientid` | Client session ID | `123456` |

### Extra parameters per event

| Event | Parameter | Description |
|---|---|---|
| `update_publish` | `time` | Seconds since the publish started |
| `update_publish` | `timestamp` | Timestamp of the latest audio/video packet |
| `publish_done` | `bytes_in` | Total bytes received from the encoder |
| `publish_done` | `bytes_out` | Total bytes distributed to the CDN and viewers |

`bytes_in` and `bytes_out` are in bytes.

## Pass your own data with the stream name

You can append your own query parameters to the **stream name** (not the server URL) when you publish. They are forwarded unchanged in the webhook body, so you can check a passcode, a user ID or a session ID. You can add as many parameters as you need.

| Encoder type | What to enter |
|---|---|
| Separate server URL and stream key fields (for example OBS) | Server: `rtmp://bintu-vtrans.nanocosmos.de/live`<br>Stream key: `XXXXX-YYYYY?passcode=your_passcode` |
| One combined URL field | `rtmp://bintu-vtrans.nanocosmos.de/live/XXXXX-YYYYY?passcode=your_passcode` |
| WHIP ingest or nanoStream Webcaster | URL-encode the parameters. See [WebRTC & WHIP ingest](#/ingest/whip). |

For the example above, your endpoint receives this `on_publish` body:

```text
passcode=your_passcode&call=publish&name=XXXXX-YYYYY&app=live&addr=203.0.113.10&clientid=123456
```

## Example endpoint

A minimal Node.js endpoint that only allows publishing with the right passcode:

```js
import express from "express";

const app = express();
app.use(express.urlencoded({ extended: false }));

app.post("/hook", (req, res) => {
  const { call, name, passcode } = req.body;

  if (call === "publish") {
    // Decide fast: the encoder is waiting for this answer.
    return passcode === process.env.INGEST_PASSCODE
      ? res.sendStatus(200)
      : res.sendStatus(403);
  }

  // update_publish and publish_done: log and acknowledge.
  console.log(call, name, req.body.bytes_in, req.body.bytes_out);
  res.sendStatus(200);
});

app.listen(8080);
```

> [!IMPORTANT]
> Answer `200` to `update_publish` and `publish_done` too. Only `200` counts as success.

<!-- VERIFY: Confirm what happens when the endpoint returns non-200 to update_publish (does the platform stop a running ingest?). The source only states the publish decision. -->

## Troubleshooting

| Symptom | Check |
|---|---|
| No stream can go live since you set the webhook | Is the endpoint reachable from the internet over HTTPS, and does it return `200`? Check firewall rules for inbound calls. |
| Stream starts are slow | Measure your endpoint's response time; aim for 100–300 ms. |
| The encoder reports `Publishing denyed by notify event handler` | Your webhook (or the platform) rejected that stream name. Check the stream in the Dashboard and your endpoint's logs. |
| Custom parameters are missing | Append them to the stream name, not to the server URL. For WHIP, URL-encode them. |

## Alert webhooks (nanoStream Analytics)

Separate from the ingest webhook, nanoStream Analytics can send stream health alerts to a webhook receiver. You set it up in the Analytics dashboard. See [Alerts, monitoring & email notifications](#/analytics/alerts).

## Next steps

- [Ingest security](#/ingest/security): other ways to protect your ingest
- [nanoStream REST API](#/api/rest): manage streams programmatically
- [Security overview](#/protect/overview): how ingest and playback protection fit together
