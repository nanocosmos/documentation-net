---
id: api/realtime
title: nanoStream Real-Time API
description: Control live streams while they run: start and stop On-Demand Recording and switch Multi-Camera angles with REST calls. Full endpoint reference.
updated: 2026-11-17
---

The nanoStream Real-Time API lets your application act on streams while they are live. You don't configure recording or camera switching ahead of time; you trigger them on demand with REST calls. It covers two features: [On-Demand Recording](#/exp/recording) and [Multi-Camera](#/exp/multi-camera) switching.

Typical uses:

- Live casino and iGaming: record each game round (Game Round Recording) and cut between table, dealer and wheel cameras.
- Sports: cut between camera positions during a match.
- Live events: record selected segments of a longer broadcast.
- Compliance: record only when needed, with no unnecessary storage.

> [!NOTE]
> The Real-Time API is a business feature. Contact sales via https://www.nanocosmos.net/contact/ to enable it for your organisation.

> [!TIP]
> **Try it in the Builder Hub:** the On-Demand Recording and Multi-Camera tools run these API calls on your own streams, with no code. [Start for Free](https://builder.nanocosmos.net)

## Base URL and authentication

| | Value |
|---|---|
| Base URL | `https://real-time-api.nanostream.cloud` |
| Auth | Access token (JWT) as `Authorization: Bearer <token>` |
| Format | JSON over HTTPS |
| Interactive reference | https://real-time-api.nanostream.cloud/docs |

The token is the same access token you use with the REST API (the API docs call it a "bintu token"). Mint one from your API key with the Cloud Token Service or from a Dashboard login. See [APIs & SDKs overview](#/api/overview).

```bash
export BINTU_TOKEN="<YOUR_ACCESS_TOKEN>"
```

The Multi-Camera endpoints also accept the token as `X-BINTU-TOKEN: <token>`, or your API key as `X-BINTU-APIKEY: <key>`.

In paths, `{stream}` is a stream name (`XXXXX-YYYYY`) or a stream ID (UUID).

## On-Demand Recording

Start and stop recording a live stream at any moment. Each start/stop pair is one recording session and produces its own file. You can run several sessions on the same stream.

### Before you start

- A stream that is live (ingesting) right now. See [Ingest overview](#/ingest/overview).
- On-Demand Recording enabled for your organisation.

### Start a recording

```bash
curl -X POST "https://real-time-api.nanostream.cloud/stream/{stream}/rec/start" \
  -H "Authorization: Bearer $BINTU_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{ "filename": "my_recording_001" }'
```

```json
{ "recordingId": "XXXXX-YYYYY-rec-my_recording_001" }
```

> [!IMPORTANT]
> Filenames may contain letters, digits and underscores only, 1–64 characters, no `-` and no file extension. `round_1042` is valid; `round-1042.mp4` is rejected with `400`.

### Stop a recording

Stop the session with the filename you started it with:

```bash
curl -X POST "https://real-time-api.nanostream.cloud/stream/{stream}/rec/stop" \
  -H "Authorization: Bearer $BINTU_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{ "filename": "my_recording_001" }'
```

```json
{ "streamname": "XXXXX-YYYYY", "filename": "my_recording_001", "stopped": true }
```

Stopping is safe to repeat. If the session was already stopped, `stopped` is `false` and nothing changes.

### List active recordings

```bash
curl "https://real-time-api.nanostream.cloud/stream/{stream}/rec" \
  -H "Authorization: Bearer $BINTU_TOKEN"
```

```json
{ "streamname": "XXXXX-YYYYY", "recordings": [{ "filename": "my_recording_001" }] }
```

### Get the recorded files

```bash
curl "https://real-time-api.nanostream.cloud/stream/{stream}/rec/files" \
  -H "Authorization: Bearer $BINTU_TOKEN"
```

```json
{
  "streamname": "XXXXX-YYYYY",
  "files": [
    {
      "name": "my_recording_001.mp4",
      "url": "https://bintu-vod.nanocosmos.de/vod/rec/my_recording_001.mp4",
      "size": "12345678",
      "createdAt": "2026-10-20T10:30:00Z"
    }
  ]
}
```

Files usually appear within about a minute after a recording stops. `size` and `createdAt` can be `null` until the file is ready. The list also includes files from automatic recording (see [Live Processing](#/process/live-processing)), newest first.

### Recording endpoints

| Method | Path | Body | Purpose |
|---|---|---|---|
| `POST` | `/stream/{stream}/rec/start` | `{ "filename": "…" }` | Start a recording session |
| `POST` | `/stream/{stream}/rec/stop` | `{ "filename": "…" }` | Stop a recording session |
| `GET` | `/stream/{stream}/rec` | — | List active recording sessions |
| `GET` | `/stream/{stream}/rec/files` | — | List finished recordings with download URLs |

| Status | Meaning |
|---|---|
| `400` | Missing or invalid input, for example a filename with `-` |
| `401` | Missing or invalid token |
| `403` | The stream doesn't belong to your organisation |
| `404` | The stream wasn't found |
| `502` / `504` | An upstream service failed or couldn't be reached. Try again. |

## Multi-Camera switching

Each camera angle is a normal live stream. You group the angles, embed one player, and your backend decides which angle is on air. Every connected player follows, without a gap and without a video mixer.

How it works:

1. **Set up a stream group** (the API calls it a *room*) with `POST /rooms/setup`. You get a ready-to-embed player URL.
2. **Embed the player URL** in an iframe. Viewers see the default angle immediately.
3. **Switch** with `PUT /rooms/{roomId}/switch` whenever you want to cut.
4. **Players follow.** The API pushes the change to every player over server-sent events.

Built-in behaviour:

- If a switch fails, the player retries and keeps playing the last good angle.
- A viewer who joins or reconnects gets the angle that is on air right now.
- Every switch has a sequence number, so an old event never overwrites a newer one.
- Viewers never receive the full list of angles.

### Before you start

- Multi-Camera enabled for your organisation.
- One live stream per angle (up to 10), each with its own encoder.

### Endpoints

| Method | Path | Called by | Purpose |
|---|---|---|---|
| `POST` | `/rooms/setup` | Your backend | Set up a stream group and get the player URL |
| `PUT` | `/rooms/{roomId}/switch` | Your backend | Change the angle on air |
| `GET` | `/rooms/{roomId}/events` | The player | Receive switch events (server-sent events) |

### POST /rooms/setup

Call it once per group, for example once per table or show. Each stream is checked against your account.

```bash
curl -X POST "https://real-time-api.nanostream.cloud/rooms/setup" \
  -H "Authorization: Bearer $BINTU_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "roomId": "roulette-7",
    "streams": [
      { "label": "wide",   "stream": "XXXXX-AAAAA", "active": true },
      { "label": "wheel",  "stream": "XXXXX-BBBBB" },
      { "label": "dealer", "stream": "XXXXX-CCCCC" }
    ]
  }'
```

| Field | Type | Required | Description |
|---|---|---|---|
| `roomId` | string | No | Your name for the group. If omitted, one is generated from your organisation and the default angle's label, so set your own when you run more than one group. |
| `streams` | array | Yes | 1–10 angles. Exactly one must have `active: true`. |
| `streams[].label` | string | Yes | Your name for the angle. Unique within the group, compared case-insensitively. Used in switch calls. |
| `streams[].stream` | string | Yes | Stream name or stream ID (UUID) |
| `streams[].active` | boolean | No | `true` for the angle viewers see first. Default `false`. |
| `security.jwtoken` | string | No | Playback token for organisations with secure playback. It is built into the player URL. |

Response `201 Created`:

```json
{
  "roomId": "roulette-7",
  "playerUrl": "https://…/player.html?roomId=roulette-7&token=…",
  "streams": [
    { "label": "wide",   "streamId": "951dfcca-…", "streamName": "XXXXX-AAAAA", "active": true },
    { "label": "wheel",  "streamId": "a1b2c3d4-…", "streamName": "XXXXX-BBBBB", "active": false },
    { "label": "dealer", "streamId": "f0e1d2c3-…", "streamName": "XXXXX-CCCCC", "active": false }
  ]
}
```

| Status | Meaning |
|---|---|
| `400` | Invalid input, for example no `active` angle, or more than one |
| `401` | Missing or invalid token |
| `403` | A stream doesn't belong to your organisation |
| `404` | A stream wasn't found in your account |
| `502` / `504` | An upstream service failed or couldn't be reached. Try again. |

### Embed the player

Put the `playerUrl` in an iframe. Don't build the URL yourself: it contains a signed token that lets the player receive switch events for this group.

```html
<iframe
  src="PLAYER_URL_FROM_SETUP"
  width="1280"
  height="720"
  frameborder="0"
  allow="autoplay; fullscreen"
  allowfullscreen></iframe>
```

The player starts with autoplay, muted (`automute`), fast start on, and `latencyControlMode` `balancedadaptive`. If you didn't pass a playback token to `/rooms/setup`, you can append `group.security.jwtoken=<playback token>` to the player URL.

### PUT /rooms/{roomId}/switch

Send the label to put on air in `active`, and the full set of angles in `angles`, with every call.

```bash
curl -X PUT "https://real-time-api.nanostream.cloud/rooms/roulette-7/switch" \
  -H "Authorization: Bearer $BINTU_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "active": "wheel",
    "angles": {
      "wide":   "XXXXX-AAAAA",
      "wheel":  "XXXXX-BBBBB",
      "dealer": "XXXXX-CCCCC"
    }
  }'
```

| Field | Type | Required | Description |
|---|---|---|---|
| `active` | string | Yes | Label of the angle to put on air. Must be a key in `angles`. |
| `angles` | object | Yes | All angles as `label: streamName`. Send it with every switch call. |

Response `200 OK`:

```json
{ "ok": true, "roomId": "roulette-7", "active": "wheel", "seq": 1726900749616 }
```

`seq` is a sequence number (a timestamp in milliseconds). Players use it to ignore out-of-date events.

| Status | Meaning |
|---|---|
| `400` | Invalid input, for example `active` isn't in `angles` |
| `401` | Missing or invalid token |
| `502` / `504` | An upstream service failed or couldn't be reached. Try again. |

### GET /rooms/{roomId}/events

A [server-sent events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events) stream that tells the player which angle is on air. The hosted player opens it automatically; you only need it if you build your own player.

```http
GET /rooms/roulette-7/events?token=<PLAYER_TOKEN>
```

It doesn't use your access token. It uses the signed player `token` from the `playerUrl`, which can only read switch events for that one group, so it is safe to give to viewers.

| Event | When | Data |
|---|---|---|
| `source` | On connect (if an angle has been switched to) and on every switch | `roomId`, `active` label, `seq`, `source.streamname` |
| `waiting` | On connect, if no switch has happened yet | `roomId` |
| `: ping` | Every 20 seconds | Keep-alive comment, no data |

```text
event: source
data: {"roomId":"roulette-7","active":"wheel","seq":1726900749616,"source":{"streamname":"XXXXX-BBBBB"}}
```

## Error format

All Real-Time API errors use one JSON shape:

```json
{
  "error": {
    "code": "bad_request",
    "message": "exactly one stream must be active"
  }
}
```

| `code` | HTTP status |
|---|---|
| `bad_request` | 400 |
| `unauthenticated` | 401 |
| `forbidden` | 403 |
| `stream_not_found` | 404 |
| `internal_error` | 500 |
| `bintu_error` | 502 |
| `vtrans_error` | 502 |
| `upstream_unavailable` | 504 |

## Next steps

- [On-Demand Recording](#/exp/recording): use cases and workflow, including Game Round Recording
- [Multi-Camera](#/exp/multi-camera): set up angles without code
- [Playback tokens](#/protect/tokens): secure the Multi-Camera player
- [APIs & SDKs overview](#/api/overview): mint the access token
