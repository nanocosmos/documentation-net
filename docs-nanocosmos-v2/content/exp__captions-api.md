---
id: exp/captions-api
title: AI Live Captions API
description: Turn on AI Live Captions with the nanoStream REST API, show captions in your own player, and download transcripts after the stream.
updated: 2026-11-17
---

This guide takes you through AI Live Captions end to end with the API: sign in, create a stream, configure captions, go live, show the captions in your own player, and download the transcripts. For what AI Live Captions are and the language list, see [AI Live Captions & translations](#/exp/captions).

Captions are configured with the nanoStream REST API, also called the bintu API — hostnames and headers keep the bintu name. The only step that is not an API call is pointing your encoder at the ingest URL.

## Overview

| Step | Call |
|---|---|
| 1. Sign in | `POST /user/validate` |
| 2. Create or load a stream | `POST /stream` or `GET /stream/{id}` |
| 3. Configure captions | `POST /stream/{id}/options` |
| 4. Go live | Start your encoder; poll `GET /stream/{id}` or use webhooks |
| 5. Show captions | Caption player embed or nanoStream Messenger library |
| 6. Download replay and transcripts | Static files on the VOD CDN, no API call |

Base URL: `https://bintu.nanocosmos.de`. Authenticate with your API key in the `X-BINTU-APIKEY` header. See [APIs & SDKs overview](#/api/overview) for API keys and tokens.

## Permissions

| Operation | nanoAdmin | nanoUser | nanoReadOnly |
|---|---|---|---|
| Sign in, stream info | ✓ | ✓ | ✓ |
| Create stream | ✓ | ✓ | ✗ |
| Create, read, change, delete caption options | ✓ | ✓ | ✗ |

AI Live Captions must be enabled for your organisation. If it isn't, the caption option calls return `403` with `LiveCaptioningNotEnabled`. See [Availability and billing](#/exp/captions).

## 1. Sign in

Validate the user's credentials. The response contains a token and, for nanoAdmin users, the organisation's API key.

```bash
curl -X POST https://bintu.nanocosmos.de/user/validate \
  -H "content-type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "<YOUR_PASSWORD>"
  }'
```

Call `GET /organisation` afterwards to check the key and load the organisation profile.

> [!TIP]
> Building a sign-in UI? `POST /user/password` resets a password. It always returns `200` and never reveals whether the email exists, so show a generic confirmation message.

## 2. Create or load a stream

Create a new stream:

```bash
curl -X POST https://bintu.nanocosmos.de/stream \
  -H "X-BINTU-APIKEY: YOUR_API_KEY" \
  -H "content-type: application/json" \
  -d '{
    "type": "low-latency",
    "tags": ["live-event"]
  }'
```

To continue with an existing stream, load it with `GET /stream/{id}`. To check whether a stream name is already taken, use `POST /stream/validate`.

Both responses contain `ingest.rtmp`. Put `url` into your encoder as the server and `streamname` as the stream key:

```text
ingest:
  rtmp:
    url: rtmp://bintu-vtrans.nanocosmos.de/live
    streamname: XXXXX-12345
```

The same response has a `playout` object with ready-made playback URLs.

> [!IMPORTANT]
> Want a replay with captions and downloadable transcripts after the stream? Add Live Processing to the stream when you create it, or later with `POST /stream/{id}/processing`. Without it, live captions still work, but there is no replay and no caption files. See [Live Processing](#/process/live-processing).

<!-- VERIFY: the API guide says "include processing entries for recording"; the replay URL (/vod/replay/) suggests the `replay` job. Confirm which Live Processing job(s) produce the transcript files. -->

## 3. Configure captions

Captions are a stream option group named `captions`.

| Call | What it does |
|---|---|
| `POST /stream/{id}/options` | Turns captions on |
| `GET /stream/{id}/options` | Reads the current setup, for example to show the active languages in your UI |
| `PUT /stream/{id}/options` | Changes the languages of a stream that already has captions |
| `DELETE /stream/{id}/options?group=captions` | Turns captions off |

<!-- VERIFY: DELETE takes `?group={group}` in the API guide; the group value is assumed to be the option name `captions`. -->

### Request body

| Field | Type | Description |
|---|---|---|
| `name` | string | Always `captions` |
| `options.engine` | string | ASR engine. `deepgram` is the standard engine. |
| `options.sourceLanguage` | string | Language spoken in the stream, e.g. `en`. See the [language list](#/exp/captions). |
| `options.targetLanguages` | array of strings | Optional. Translation languages, e.g. `["de", "fr"]`. Leave empty for the source-language transcript only. |

<!-- VERIFY: field contradiction. The API guide (Aug 2026) uses `targetLanguages` as a JSON array and says it must not include the source language. The old Live Captions overview lists the field as `targetLanguage (optional)`, and the support reference shows `"targetLanguages": "en,de,es"` as a comma-separated string that includes the source. This page follows the API guide. Confirm against the bintu API spec. -->

Transcript plus German translation:

```bash
curl -X POST https://bintu.nanocosmos.de/stream/YOUR_STREAM_ID/options \
  -H "X-BINTU-APIKEY: YOUR_API_KEY" \
  -H "content-type: application/json" \
  -d '{
    "name": "captions",
    "options": {
      "engine": "deepgram",
      "sourceLanguage": "en",
      "targetLanguages": ["de"]
    }
  }'
```

Transcript only:

```bash
curl -X POST https://bintu.nanocosmos.de/stream/YOUR_STREAM_ID/options \
  -H "X-BINTU-APIKEY: YOUR_API_KEY" \
  -H "content-type: application/json" \
  -d '{"name":"captions","options":{"engine":"deepgram","sourceLanguage":"en"}}'
```

> [!NOTE]
> The transcript in the source language is always created. `targetLanguages` must not contain the source language or one of its regional variants (for example `en-US` with source `en`); the API rejects that combination.

> [!IMPORTANT]
> Changes take effect on the next ingest session. Change captions before the stream starts, or restart the stream afterwards.

## 4. Go live

Start your encoder with the ingest URL and stream name from step 2. There is no separate "go live" call, and captions start automatically.

To follow the stream state, poll `GET /stream/{id}` and watch `state`: it becomes `live` when ingest starts, and `ended` when it stops. Authenticate every poll with your API key or token (anonymous requests can be rejected with `403`), and back off on repeated failures.

> [!TIP]
> Prefer push over polling: organisation webhooks fire `on_publish` when a stream starts ingesting and `on_publish_done` when it stops. A webhook covers every stream of the organisation, so filter on the stream `name` in the payload. See [Webhooks](#/api/webhooks).

To end the broadcast, stop the encoder. The stream is immediately ready for the next ingest session.

## 5. Show captions in your own player

The quickest way is the caption player embed, described in [Show captions to viewers](#/exp/captions). For your own player or UI, use the nanoStream Messenger library. It opens a WebSocket connection to the caption service and writes each caption into an HTML element you choose.

Each language pair is a caption channel named `STREAMNAME-SOURCE-TARGET`, e.g. `XXXXX-YYYYY-en-de`. The source-language transcript is `XXXXX-YYYYY-en-en`.

### Load the library

```html
<script src="https://nmessenger.nanostream.cloud/client/nmessenger.js"></script>
```

### Add a caption overlay

```html
<div id="caption-text" class="overlay-text"></div>

<style>
  .overlay-text {
    position: absolute;
    left: 0; right: 0; bottom: 5%;
    margin: 0 auto;
    padding: 0.5rem 0.75rem;
    max-width: 80%;
    font-family: system-ui, sans-serif;
    font-size: 1rem;
    line-height: 1.4;
    text-align: center;
    background: rgba(0, 0, 0, 0.55);
    color: #fff;
    border-radius: 6px;
    pointer-events: none; /* captions never block the player controls */
    z-index: 9999;        /* captions stay above the player UI */
  }
</style>
```

Place the overlay inside the element that holds your player, so `position: absolute` places it over the video.

### Connect to the caption channel

```js
document.addEventListener("DOMContentLoaded", function () {
  const messenger = new NanoMessenger(
    "bintu-nmessenger.nanostream.cloud", // caption server
    443,                                 // secure WebSocket port
    { overlayDiv: "caption-text" }       // ID of your overlay element
  );

  const captionToken = null; // "<YOUR_JWT>" for secure streams, null otherwise

  messenger.connect(
    captionToken,
    null,                    // user: not needed for captions
    "XXXXX-YYYYY-en-de",     // caption channel
    () => console.log("Captions connected"),
    (error) => console.error("Caption connection failed:", error)
  );
});
```

<!-- VERIFY: the old page shows two server hosts — `bintu-nmessenger.nanostream.cloud` in the code and an internal (non-public) host in the parameter table. The public host is used here; confirm it is the production caption server. -->

| Parameter | Where | Description |
|---|---|---|
| server | `new NanoMessenger(server, port, options)` | Caption server host |
| port | `new NanoMessenger(...)` | `443` (always secure WebSocket) |
| `overlayDiv` | `options` | ID of the element that receives the captions. It must exist in the DOM before you create the client. |
| token | `messenger.connect(token, ...)` | Playback token for secure streams, `null` for non-secure streams |
| user | `messenger.connect(token, user, ...)` | Optional, `null` for captions |
| channel | `messenger.connect(..., channel, ...)` | Caption channel `STREAMNAME-SOURCE-TARGET` |

Once connected, each caption replaces the content of the overlay element, and the library reconnects on its own when the connection drops. To offer several languages, connect to the channel the viewer picks.

For secure streams, the caption token is the same playback token you use for the video. See [Playback tokens](#/protect/tokens).

## 6. Download replay and transcripts

When the stream was recorded (step 2), the replay and the caption files are static files on the VOD CDN. They need no API key, so role permissions don't apply.

```text
https://bintu-vod.nanocosmos.de/vod/replay/{streamName}.m3u8
https://bintu-vod-eu-02-ak.nanocosmos.de/transcript/{orgHash}/{streamName}/{streamName}.{langPair}.{format}
```

| Placeholder | Meaning | Example |
|---|---|---|
| `{streamName}` | Full stream name | `XXXXX-12345` |
| `{orgHash}` | The part of the stream name before the first `-` | `XXXXX` |
| `{langPair}` | `{sourceLanguage}-{targetLanguage}` | `en-en` (transcript), `en-de` (translation) |
| `{format}` | `vtt`, `srt` or `txt`. All three exist for every language pair. | `vtt` |

For a stream `XXXXX-12345` with source `en` and target `de`:

```text
https://bintu-vod-eu-02-ak.nanocosmos.de/transcript/XXXXX/XXXXX-12345/XXXXX-12345.en-en.vtt
https://bintu-vod-eu-02-ak.nanocosmos.de/transcript/XXXXX/XXXXX-12345/XXXXX-12345.en-de.srt
https://bintu-vod-eu-02-ak.nanocosmos.de/transcript/XXXXX/XXXXX-12345/XXXXX-12345.en-de.txt
```

A bare language code (`XXXXX-12345.de.vtt`) does not exist: always use the pair.

Files appear about one to two minutes after the stream ends. A `404` means the files are not ready yet, or the stream name or language pair doesn't match. This URL layout applies to current recordings; older recordings may use a different layout.

To play the replay with captions, use the [Live replay](#/exp/replay) player or any HLS player with the VTT file.

## Errors

| Status | Meaning | What to do |
|---|---|---|
| `400` | Invalid language setup, e.g. the source language in `targetLanguages` | Fix the request body |
| `401` | Missing or invalid API key or token | Check the `X-BINTU-APIKEY` header |
| `403 LiveCaptioningNotEnabled` | AI Live Captions is not enabled for the organisation | [Contact us](https://www.nanocosmos.net/contact/) |
| `403` | Your role is nanoReadOnly | Use a nanoAdmin or nanoUser account |
| `404` on a transcript URL | Files not ready, or wrong name or language pair | Wait a minute, then check the URL parts |
| `NanoMessenger is not defined` | The library isn't loaded yet | Create the client inside `DOMContentLoaded` |
| Captions received but not shown | `overlayDiv` doesn't match an existing element ID | Match the IDs |

## Next steps

- [AI Live Captions & translations](#/exp/captions): languages, Builder Hub and Dashboard setup
- [nanoStream REST API](#/api/rest): streams, states and the full API reference
- [Webhooks](#/api/webhooks): get notified when streams start and stop
- [Live Processing](#/process/live-processing): recording for replay and transcripts

> [!TIP]
> **Try it in the Builder Hub:** the **AI Live Captions** tool runs this exact flow on your own stream; see [AI Live Captions & translations](#/exp/captions). [Start for Free](https://builder.nanocosmos.net)
