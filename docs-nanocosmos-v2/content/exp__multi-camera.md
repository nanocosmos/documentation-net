---
id: exp/multi-camera
title: Multi-Camera
description: Group several camera angles into one stream group and cut between them live, with every viewer following in sync, from the Builder Hub or the Real-Time API.
updated: 2026-11-17
---

Multi-Camera lets you cut between several camera angles while your viewers watch one continuous video. Each angle is a normal live stream. You decide which angle is on air, and every connected player follows within a moment, with no video mixer or production software involved.

Use it for a live casino table with wide, wheel and dealer cameras, sports with several camera positions, live auctions that show the lot from every angle, or events with stage, speaker and audience cameras.

## How it works

1. **Set up a stream group.** You send the list of camera angles to the [nanoStream Real-Time API](#/api/realtime). The API calls a stream group a *room*. It checks each stream and returns a ready-to-embed player URL.
2. **Embed the player.** You put the player URL in an iframe. Viewers start on the default angle straight away.
3. **Switch angles.** When you want to cut, your backend sends one call with the angle to put on air.
4. **Players follow.** The API pushes the change to every connected player, and each one switches without a gap.

Built-in reliability:

- **No black screen.** If a switch fails, the player retries and keeps playing the last good angle.
- **Instant start.** Viewers see video as soon as the player loads, with no waiting screen.
- **Late joiners are in sync.** A viewer who joins or reconnects gets the angle that is on air now.
- **Order is guaranteed.** Every switch has a sequence number, so an old event never overwrites a newer one.

> [!NOTE]
> Multi-Camera switches the program for *all* viewers, driven by your backend. To let each viewer pick a stream themselves, see [Multi-Player](#/exp/multi-player) and the player's stream switching in [Player features](#/player/features).

## Before you start

| You need | Details |
|---|---|
| Account | A free account, or a production account with Multi-Camera enabled |
| Streams | One live stream per camera angle, up to 10. Create them in the setup, or use existing ones. |
| Encoders | One encoder per angle, sending to its stream. See [RTMP ingest & encoder settings](#/ingest/encoders). |
| Token (API only) | A bintu token, or your API key. See [nanoStream Real-Time API](#/api/realtime). |

<!-- VERIFY: availability. The Real-Time API docs say Multi-Camera Switching "requires a business upgrade"; the Builder Hub docs and marketing say free accounts include Multi-Camera. Confirm the rule for production accounts. -->

## Set it up

There is no Dashboard setting for Multi-Camera; use the Builder Hub or the API.

:::tabs
@tab Builder Hub
**Who can use it:** free account or existing customer. Guests see **Set up multi-camera** marked **Sign in**; clicking it opens the sign-in form. The **Multi-Camera Preview** under **Demos** works without an account.

<!-- VERIFY: the live hub (AUDIENCE map) shows Set up multi-camera to every production account and has no feature check for it; the Real-Time API docs say Multi-Camera Switching needs a business upgrade (see the availability VERIFY above). -->

The tool runs the whole flow on your own streams and logs every switch.

![Builder Hub multi-camera setup: a program player showing the angle on air, three camera buttons (wide on air, close and dealer on standby) and the event log](https://docs.nanocosmos.net/assets/images/multicam-setup-6dc8c6495cee1b025d0ef70d61ffee22.webp "Click a camera, or press 1–6, to cut: every viewer's player follows the angle on air.")

1. Open [builder.nanocosmos.net](https://builder.nanocosmos.net), sign in, and choose **Build › Stream › Set up multi-camera**. The tool opens with your hub sign-in, so its **Connect** step is already done.
2. **Camera Angles:** choose how many angles you need. **Create new** makes a fresh stream for each angle, with optional tags and transcoding; **Use existing** lets you pick streams your organisation already has (**Refresh streams** reloads the list). Click **Configure Streams**.
3. **Stream Group (Room):** enter a **Group Name**, or leave it blank to have one generated, and click **Create Stream Group**. Reusing a name picks up an earlier group: its angles are replaced, and the angle on air stays on air.
4. **Control:** the player shows what your viewers see. Click a camera, or press **1** to **6**, to cut. The on-air angle is green, and the **Event log** lists every switch.
5. Click **Copy player link** to get the link for your viewers. **How it works & API** shows the ingest details for each angle and the exact API calls for your group. Start one encoder per angle with those details.

**What you get:** a stream group (room) that holds your camera angles with one angle on air; a player link your viewers open to watch the program output (late joiners start on the angle that is on air now); and a log of every cut you made.

**Just want to look first?** On the tool page, **See it with sample cameras** opens the **Multi-Camera Preview**; guests and free accounts also find it under **Demos**. It shows four camera angles we stream, cut to one program output. Click an input, press **1** to **4**, or use **Take Next** (Space). The bar above it reads *Sample content: four camera angles we stream for this demo.* Nothing there touches your account.

@tab API
**Who can use it:** any account, with a bintu token or your API key.

Base URL: `https://real-time-api.nanostream.cloud`. Authenticate the setup and switch calls with `Authorization: Bearer <YOUR_BINTU_TOKEN>`, `X-BINTU-TOKEN: <YOUR_BINTU_TOKEN>`, or your API key in `X-BINTU-APIKEY`.

1. Call `POST /rooms/setup` once per group with your camera angles, exactly one of them `active`. The response contains the `playerUrl`.
2. Put the `playerUrl` into an iframe on your page.
3. Call `PUT /rooms/{roomId}/switch` with the label to put on air whenever you want to cut.

**What you get:** one call sets up the group, one call switches the angle, and every connected player follows. The [API walkthrough](#/exp/multi-camera#api-walkthrough) below has the full requests, responses and fields for each step.
:::

## What can go wrong

| Problem | What to do |
|---|---|
| A tile or the program output stays black | That angle isn't live yet. Start its encoder with the ingest details (in the Builder Hub under **How it works & API**). |
| The Builder Hub tool asks you to sign in | You're a guest. Sign in or create a free account; the Multi-Camera Preview works without one. |
| You want each viewer to choose their own angle | Multi-Camera switches the program for everyone. Use [Multi-Player](#/exp/multi-player) instead. |

## API walkthrough

### Step 1: Set up a stream group

Call `POST /rooms/setup` once per group, for example when a table opens. Give each angle a label and mark exactly one as `active`: that is what viewers see first.

```bash
curl -X POST https://real-time-api.nanostream.cloud/rooms/setup \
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

```js
const res = await fetch('https://real-time-api.nanostream.cloud/rooms/setup', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${process.env.BINTU_TOKEN}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    roomId: 'roulette-7',
    streams: [
      { label: 'wide',   stream: 'XXXXX-AAAAA', active: true },
      { label: 'wheel',  stream: 'XXXXX-BBBBB' },
      { label: 'dealer', stream: 'XXXXX-CCCCC' },
    ],
  }),
});
const { roomId, playerUrl } = await res.json();
```

Response (`201 Created`):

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

| Field | Type | Required | Description |
|---|---|---|---|
| `roomId` | string | No | Your name for the group. If left out, one is generated from your organisation and the default angle's label, so set your own when you run more than one group. |
| `streams` | array | Yes | 1–10 camera angles. Exactly one has `active: true`. |
| `streams[].label` | string | Yes | Name of the angle, unique within the group (case-insensitive). You use it in every switch call. |
| `streams[].stream` | string | Yes | Stream name (`XXXXX-YYYYY`) or stream ID (UUID) |
| `streams[].active` | boolean | No | `true` for the angle viewers see first. Default `false`. |
| `security.jwtoken` | string | No | Playback token for organisations with secure playback. It is built into the player URL. |

### Step 2: Embed the player

Put the `playerUrl` into an iframe. Don't build the URL yourself: it contains a signed token that lets the player receive switch events for this group only, so it is safe to give to viewers.

```html
<iframe
  src="PLAYER_URL_FROM_SETUP"
  width="1280"
  height="720"
  frameborder="0"
  allow="autoplay; fullscreen"
  allowfullscreen>
</iframe>
```

The player starts muted with autoplay, uses fast start and the `balancedadaptive` latency mode. If you didn't pass a playback token to `/rooms/setup`, append `&group.security.jwtoken=<YOUR_JWT>` to the player URL for secure streams.

### Step 3: Switch angles

Call `PUT /rooms/{roomId}/switch` whenever you want to cut. Send the label to put on air in `active`, and the full set of angles in `angles` with every call.

```bash
curl -X PUT https://real-time-api.nanostream.cloud/rooms/roulette-7/switch \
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

```json
{ "ok": true, "roomId": "roulette-7", "active": "wheel", "seq": 1726900749616 }
```

Every player in the group switches to the `wheel` angle. `seq` is a sequence number (a timestamp in milliseconds) that players use to ignore out-of-date events.

## API reference

| Method | Path | Called by | Purpose |
|---|---|---|---|
| `POST` | `/rooms/setup` | Your backend | Set up a stream group and get the player URL |
| `PUT` | `/rooms/{roomId}/switch` | Your backend | Change the angle on air |
| `GET` | `/rooms/{roomId}/events` | The player | Receive switch events (server-sent events) |

### Switch events

The hosted player opens `GET /rooms/{roomId}/events?token=<player token>` on its own. It authenticates with the signed player token from the player URL, not your bintu token. Viewers never receive the full list of angles.

| Event | When | Data |
|---|---|---|
| `source` | On connect (if an angle is on air) and on every switch | `roomId`, `active`, `seq`, `source.streamname` |
| `waiting` | On connect, if no switch has happened yet | `roomId` |
| `: ping` | Every 20 seconds | Keep-alive comment, no data |

```text
event: source
data: {"roomId":"roulette-7","active":"wheel","seq":1726900749616,"source":{"streamname":"XXXXX-BBBBB"}}
```

### Errors

All errors share one shape:

```json
{ "error": { "code": "bad_request", "message": "exactly one stream must be active" } }
```

| Code | Status | Typical cause |
|---|---|---|
| `bad_request` | 400 | No active angle or more than one; `active` isn't a key in `angles` |
| `unauthenticated` | 401 | Missing or invalid bintu token |
| `forbidden` | 403 | A stream doesn't belong to your organisation |
| `stream_not_found` | 404 | A stream wasn't found in your account |
| `internal_error` | 500 | Server error |
| `bintu_error`, `vtrans_error` | 502 | An upstream service returned an error. Retry. |
| `upstream_unavailable` | 504 | An upstream service couldn't be reached. Retry. |

The full OpenAPI reference, where you can try every call, is at [real-time-api.nanostream.cloud/docs](https://real-time-api.nanostream.cloud/docs).

## Next steps

- [nanoStream Real-Time API](#/api/realtime): authentication and the complete reference
- [Playback tokens](#/protect/tokens): secure the angles of your group
- [On-Demand Recording](#/exp/recording): record moments of the program on demand
- [Multi-Player](#/exp/multi-player): show several streams side by side

> [!TIP]
> **Try it in the Builder Hub:** open **Multi-Camera**, group your own streams and cut between them live, or watch the Multi-Camera Preview without an account. [Start for Free](https://builder.nanocosmos.net)
