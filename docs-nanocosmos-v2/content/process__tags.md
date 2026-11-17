---
id: process/tags
title: Stream tags & metadata
description: Organise and filter streams with tags, and add timecode or timed metadata to a live stream to sync your app with the video.
updated: 2026-11-17
---

Tags are free-form labels you attach to streams, so you can group, search and automate large numbers of them. This page also covers the two ways to carry timing data inside a live stream: server-side timecode and encoder-side metadata.

## Stream tags

Tags help you:

- group streams by customer, event, location, department or workflow
- filter the stream list in the Dashboard or with the API
- drive automation, such as routing, monitoring or auditing, based on tag values

nanoStream doesn't enforce a naming scheme. Pick one pattern and use it consistently:

| Pattern | Examples |
|---|---|
| Simple labels | `camera1`, `vip`, `marketing` |
| Hierarchical | `event2025`, `studio/west` |
| Key/value | `location:berlin`, `type:concert`, `role:guest` |

You don't need to create tags in advance. A tag that doesn't exist yet in your organisation is created when you first use it, and is then available to all users of the organisation.

Some tools set tags for you: the Builder Hub's Adaptive Bitrate Streaming tool tags its streams `abr`, and the Dashboard tags the members of a stream group it creates `Passthrough`, `1. Transcode`, `2. Transcode` and so on. Streams created with the API don't get these automatic tags.

### Tags in the nanoStream Dashboard

**When you create a stream:** in the **Tag(s)** field at https://dashboard.nanostream.cloud/stream/create, type a tag and press **Enter**. From the third character on, existing tags are suggested. Click **Show all tags** to pick from your list.

**On an existing stream:** click the edit icon at the end of the tag row to add or remove tags.

- Single stream: tags are in the **Stream Details** section.
- ABR stream group: tags are in the **Overview** section.

**Filter the stream list:** on the Streams page, use the tag filter above the list on the right. Type at least three characters, press **Enter** to apply a tag, and combine several tags to narrow the list.

The organisation overview lists all tags of your organisation. Which roles may create or change tags is described in [Organisation, users & roles](#/tools/users-roles).

### Tags with the API

The nanoStream REST API is also called the bintu API; hostnames and headers keep the bintu name. Add tags when you create a stream:

```bash
curl -X POST https://bintu.nanocosmos.de/stream \
  -H 'x-bintu-apikey: YOUR_BINTU_API_KEY' \
  -H 'content-type: application/json' \
  -d '{ "tags": ["event2026", "location:berlin"] }'
```

| Action | Endpoint |
|---|---|
| Create a stream with tags | `POST /stream` with `tags` |
| Replace the tags of a stream | `PUT /stream/{id}/tag` |
| List all tags of your organisation | Tag collection; see [nanoStream REST API](#/api/rest) |
<!-- VERIFY: request body of PUT /stream/{id}/tag, the exact path of the tag-collection call, and the query parameter for filtering the stream list by tag. The old docs link only to the API reference (internal host) for these. -->

Stream info responses include each stream's `tags`, so you can filter and route in your own backend.

## Timecode and timed metadata

If your app needs to know exactly which moment of the video a viewer sees, for example to sync game state, bets or overlays, carry timing data inside the stream. There are two ways:

| | Server-side timecode | Encoder-side metadata |
|---|---|---|
| What is sent | A nanocosmos timestamp, injected by the platform at an interval | Your own payload, sent as AMF `onFI` messages by your encoder |
| Custom data | No, timestamp only | Yes |
| RTMP ingest | Yes | Yes |
| SRT ingest | Yes | No (AMF is not part of SRT) |
| Needs | The timecode add-on on your organisation | The metadata add-on on your organisation |

Both are optional add-ons. To enable one, [contact us](#/help/support).

### Turn on server-side timecode

In the Dashboard, click **Add timecode** when you create a stream, and set the injection interval. You can also set it with the API (Set Timecode in the [nanoStream REST API](#/api/rest)).

| Setting | Value |
|---|---|
| Interval | 500 ms to 3,600,000 ms (1 hour) |
| Default | 2,000 ms |
| Recommended | 1,000–5,000 ms; use a shorter interval for finer sync |
<!-- VERIFY: Dashboard docs say default 2000 ms, recommended 1000–5000 ms; the support reference says "1000ms (default); reduce to 500ms for sub-second precision". Wrote the Dashboard values. -->

Restart the stream after enabling timecode.

### Send encoder-side metadata

Send AMF `onFI` messages with your payload from your RTMP encoder or streaming library. The nanoStream Player only exposes `onFI`; other AMF message types (such as `onTextData`) and H.264 SEI timecodes are passed through but not delivered to your page.

### Receive it in the player

For both methods, switch metadata on in the player config and listen for `onMetaData`:

```js
var config = {
  source: { /* your stream or group */ },
  playback: {
    metadata: true
  }
};

player.on('onMetaData', function (event) {
  console.log(event.data); // timecode or your custom payload
});
```

To check quickly whether metadata arrives, add `&metadata=1` to the demo player URL:

```text
https://demo.nanocosmos.de/nanoplayer/release/nanoplayer.html?group.id=XXXXX-YYYYY&metadata=1
```

For a secure organisation, also add `&group.security.jwtoken=<YOUR_JWT>`.

### If `onMetaData` never fires

- Check that `playback.metadata` is `true`.
- Check that the add-on is enabled for your organisation and, for timecode, that you restarted the stream.
- With encoder-side metadata, check that your encoder really sends `onFI` and that you ingest over RTMP, not SRT.

## Next steps

- [Stream groups](#/process/stream-groups)
- [Player events & error codes](#/player/events-errors)
- [nanoStream REST API](#/api/rest)
- [Organisation, users & roles](#/tools/users-roles)
