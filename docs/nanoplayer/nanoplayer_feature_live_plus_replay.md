---
id: nanoplayer_feature_live_plus_replay
title: Live + Replay
sidebar_label: Live + Replay
---

Live replay lets your viewers go back in time during a live stream, return to the live edge with one click, and keep watching the recording after the event has ended. It all happens in one player frame: the Live + Replay player detects what is possible and switches on its own.

Use it when viewers join late or want to see a moment again: a goal, a contested bid, a key slide, or the whole event afterwards.

## Live replay, recording or continuous recording?

| | Live replay | On-Demand Recording | Continuous recording |
|---|---|---|---|
| What you get | Viewers rewind a running stream and keep watching after it ends | One file per start/stop pair, only the parts you choose | The whole session, from start to end |
| Who controls it | The viewer, in the player | Your application (REST calls) or you in the Builder Hub | The stream configuration, automatically |
| Typical use | DVR-style rewind, catch-up, post-event viewing | Game rounds, highlights, compliance clips | Archive, full-event VOD, backup |
| Output | HLS (`.m3u8`) replay | One MP4 file per recording | MP4 files of the whole session |
| Set up with | The `replay` job in Live Processing + the Live + Replay player | nanoStream Real-Time API or the Builder Hub | The `rec` job in Live Processing |
| Page | This page | [On-Demand Recording](/docs/realtime-api/realtime_api_recording) | [Live Processing](/docs/cloud/live_processing) |

:::info

Live replay is not On-Demand Recording. Live replay plays a recording of the whole stream that grows while you are live; On-Demand Recording creates separate files for moments you pick.

:::

## How it works

The Live + Replay player combines two playback engines. Only one is on screen at a time.

| Mode | Engine | What it plays |
|---|---|---|
| Live | nanoStream Player | The live edge with ultra-low latency (MOQ or MSE), with ABR across the stream group's renditions |
| Replay | hls.js | The recording from nanocosmos VOD storage: the growing recording while the stream runs, the finished recording afterwards |

Your nanoStream Player configuration (`source`, `playback`, `style`, `events`) is reused as it is. The player adds the recording and the switching.

At start-up the player checks the live stream and its recording, then picks what to show:

| Live stream | Recording | The player shows | Status |
|---|---|---|---|
| running | growing | Live, with seek bar and **back 10 s** | Live |
| running | none yet | Live only. The seek bar unlocks once the recording appears. | Live (no replay) |
| running | only an earlier stream's, up to 7 days old | Live, with **Last broadcast** instead of the seek bar | Live |
| ended | available, up to 7 days old | The recording, paused at its start, with **Watch replay** | Replay (past session) |
| ended | none, or older than 7 days | Offline screen | Offline |

## Before you start

| You need | Details |
|---|---|
| Replay switched on | The stream needs the `replay` job of Live Processing, with a duration up to the entire stream. Switch it on as shown in [Set it up](#set-it-up). See [Live Processing](/docs/cloud/live_processing). |
| A stream group or stream name | The player takes a stream group ID or stream name, like the nanoStream Player. |

Replay needs a recording of the stream, made by Live Processing. Without it, the player still plays live, just without the seek bar.

## Set it up

Replay is switched on per stream, before you go live. Changes apply the next time the stream goes live.

<Tabs groupId="way-in" queryString="way">

<TabItem value="builder-hub" label="Builder Hub">

**Watch the demo:** open [builder.nanocosmos.net](https://builder.nanocosmos.net) and choose **Lab › Available now › Live & Replay Player**. No stream, encoder or account needed. The player starts at the live edge; drag the timeline back to rewind, and click **Live** to return. The demo is shown to guests and free accounts.

**Use replay on your own streams.** Two tools switch replay on for their stream:

| Tool | How replay is set | What you get |
|---|---|---|
| **Add AI Captions/Translations** (signed in) | The **Live Replay** step, on by default for a new stream. It only shows when your organisation has live replay. | After the stream stops, **Watch Replay** and **Copy Replay link** appear about 1–2 minutes later. |
| **Instant Live Stream** (guests too) | **Live Processing: replay**, on by default | Viewers can rewind while you're live; the **Embed code** is the player with rewind. |

Signed in, the account menu shows **Replay** as **On** or **Off** for your organisation. To put the player on your own website, see [Add the player to your page](#add-the-player-to-your-page).

</TabItem>

<TabItem value="dashboard" label="Dashboard">

**Who can use it:** free account, or existing customer with Live Processing on for the organisation, signed in at https://dashboard.nanostream.cloud.

1. **New stream:** at https://dashboard.nanostream.cloud/stream/create, open the **Live Processing** section and switch on **Live Replay** with the duration you need. **Existing stream:** open the stream overview, go to the **Live Processing** tab, click **Edit**, then **Confirm**.
2. Send your encoder to the `bintu-vtrans` ingest URL the Dashboard shows, and restart the stream if it was already live.

**What you get:** the **Live Replay** section of the **Live Processing** tab lists each session with its date (UTC), HLS file, **Rewatch** and **Clip & Share**. Details, including ABR streams, are on [Live Processing](/docs/cloud/live_processing).

</TabItem>

<TabItem value="api" label="API">

**Who can use it:** anyone with an API key of an organisation that has Live Processing on. The nanoStream REST API is also called the bintu API; hostnames and headers keep the bintu name.

Add the `replay` job to the stream's processing. Use `PUT`; the route doesn't accept `POST`. The list you send replaces the stream's processing; `duration` is 1 s up to the entire stream (`null`):

```bash
curl -X PUT https://bintu.nanostream.cloud/stream/STREAM_ID/processing \
  -H 'x-bintu-apikey: YOUR_BINTU_API_KEY' \
  -H 'content-type: application/json' \
  -d '{ "processing": [ { "id": "replay", "duration": null } ] }'
```

**What you get:** replay for the stream from its next ingest. For a stream group, make one call per member. Setting it at stream creation and fetching replay assets is on [Live Processing](/docs/cloud/live_processing).

</TabItem>

</Tabs>

## Add the player to your page

Load the nanoStream Player, hls.js and the Live + Replay script, then create the player with your usual player configuration:

```html
<script src="https://demo.nanocosmos.de/nanoplayer/api/release/nanoplayer.5.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/hls.js@1.7.3/dist/hls.min.js"></script>
<script src="https://demo.nanocosmos.de/nanoplayer/live-replay/live-replay.2.min.js"></script>

<div id="player"></div>

<script>
  const player = new LiveReplay.LiveReplayPlayer('player');
  player.setup({
    source : { group: { id: '<STREAM_GROUP_ID_OR_STREAM_NAME>' } },  // your player config
    style  : { seekBarLiveColor: '#e5883c', seekBarReplayColor: '#408bc3' },
    events : { onPlay (e) { console.log('playing', e.data.mode); } },
    liveReplayEvents : { onPlaybackModeChange (e) { console.log('now', e.data.mode); } }
  });
</script>
```

`live-replay.2.min.js` always serves the latest 2.x release. To stay on one version, load `live-replay.<version>.min.js` instead, for example `live-replay.2.0.0.min.js`.

The player finds the stream's recording on its own. Add `replay: { baseUrl: '…' }` only to read the recording from another location.

For a secure stream, add the playback token as in any player config: `source.group.security.jwtoken`. See [Playback tokens](/docs/nanoplayer/nanoplayer_token_security).

:::tip

Set `layout: 'fill'` to make the player fill its container, for example inside an iframe.

:::

### Methods

`play()`, `pause()`, `playPause()`, `goLive()`, `goReplay(target)`, `skipBack(seconds)`, `replayFromStart()`, `setVolume(v)`, `toggleMute()`, `destroy()`.

`goReplay(target)` goes to a place on the recording, from live or on the recording. Places are in seconds:

| `target` | Goes to |
|---|---|
| `{ at: 600 }` | 600 s into the recording |
| `{ fromEnd: 30 }` | 30 s before its end; on a growing recording, 30 s behind live |
| `{ wallClock: date }` | The moment broadcast at that time (a `Date` or epoch milliseconds) |
| none | Its start |

A place outside the recording is kept inside it. `goLive`, `goReplay` and `skipBack` take `{ reason: 'player-control' }` as their last argument when your own controls make the switch (see [Events](#events)).

A bare number, such as the 1.x `goReplay(0.5)`, is refused.

### Properties

Read-only, for the recording on screen. They are `null` on live and offline.

| Property | Value |
|---|---|
| `currentTime` | The playhead, in seconds |
| `duration` | The recording's length, in seconds. It grows while the stream is live. |
| `buffered` | Where the buffered part ahead of the playhead ends, in seconds |
| `wallClock` | A `Date`: when the moment on screen was broadcast |

## Your own controls

With `style: { controls: false }` the player draws only the picture: no control bar, no seek bar, no switch or offline screen. It fills its container, so give the container a size. Your page draws the controls from the methods, properties and events:

```js
player.setup({
  source : { group: { id: '<STREAM_GROUP_ID_OR_STREAM_NAME>' } },
  style  : { controls: false },
  liveReplayEvents : {
    onPlaybackModeChange (e) { /* 'live', 'replay' or 'offline': show the matching controls */ },
    onBeforePlaybackModeChange (e) { /* a switch started: show a spinner */ }
  }
});

liveButton.onclick = () => player.goLive({ reason: 'player-control' });
backButton.onclick = () => player.skipBack(10, { reason: 'player-control' });
```

`player.replayControls` says what to offer for the recording right now, by the same rules as the built-in controls: `{ seek, lastBroadcast }`. `seek` means a timeline and back 10 s; `lastBroadcast` means a **Last broadcast** button, which `goReplay({ at: 0 })` opens. Read it in your event handlers.

## What viewers can do

- **Rewind:** drag back on the seek bar, or press **back 10 s**. The player switches from live to the recording at that point.
- **Return to live:** click the **Live** badge, or drag the seek bar to its end. Playback resumes at the live edge in the quality the viewer was watching.
- **Stream ends during live viewing:** the player moves to the recording, paused, with **Watch replay**. Without a recording it shows the offline screen.
- **Stream starts again during replay:** a **Live** badge (or **Back to Live** on the offline screen) appears. The player never pulls a viewer out of a recording on its own.
- **Recording is off for the running stream, but an earlier one was recorded:** seeking back from live would land days back, so the seek bar and **back 10 s** are off. A **Last broadcast** button opens the earlier recording at its start. Recordings older than 7 days are not offered.

### Controls

The control bar is the nanoStream Player's, with additions for replay:


<Figure src={"/img/v2/docs/player_controlbar.png"} alt={"nanoStream Player control bar with play/pause, volume, seek bar, a back-10-seconds button and the Live badge"} caption={"The seek bar, the back-10-seconds button and the Live badge are what live replay adds to the player."} />


| Control | Behaviour |
|---|---|
| Seek bar | Shown once a recording exists. Releasing in the last 1 % goes back to live. Arrow keys move 2 %, Home and End jump to start and live. |
| Back 10 s | Left of the Live badge. On the recording it goes back 10 s (or to the start). From live it switches to the recording 10 s before its end. |
| Last broadcast | In the place of back 10 s, while live plays and the only recording is an earlier broadcast's. Opens it at its start. |
| Live badge | Highlighted while live. On the recording of a running stream it is dimmed and takes you back to live. Hidden after the stream ends. |
| Time | Position in the recording. Hidden at the live edge. |
| Centre button | **Play** when paused, **Watch replay** at the end of a recording or after an automatic switch to it. |

### Recording timing

The recording is written in segments, so its newest part trails the live edge by about one segment.

- From live, **back 10 s** lands about 15–20 seconds behind live.
- Releasing the seek bar in its last 1 % goes back to live, so the last 1 % of the recording (36 s on an hour) is reached with **back 10 s**. The arrow keys move the seek bar by 2 %.
- A growing recording is followed as it is written: the player picks up each new segment as soon as it appears.
- A new stream has no recording for its first 10–16 seconds. The player checks again after 12, 36 and 84 seconds and unlocks the seek bar once the recording is there.

## Styling

The player reads the nanoStream Player's colour options, so one `style` block colours both modes. Any CSS colour works.

| Option | Default | Colours |
|---|---|---|
| `symbolColor` | `rgba(244,233,233,1)` | Icons, time, Live badge |
| `controlBarColor` | `rgba(0,0,0,0.5)` | The control bar |
| `backgroundColor` | `black` | Frame and offline screen |
| `fullScreenBackgroundColor` | as `backgroundColor` | The frame in fullscreen |
| `seekBarLiveColor` | `#e5883c` | Seek bar and handle at the live edge |
| `seekBarReplayColor` | `#408bc3` | Seek bar and handle on the recording |

The older `seekBarColor` still works and colours both modes.

## Events

Events have the nanoStream Player's shape, `{ name, player, data }`, from two blocks:

- `events`: your nanoStream Player events, in both modes. On the recording, `onPlay`, `onPause`, `onStartBuffering`, `onStopBuffering`, `onVolumeChange`, `onMute`, `onUnmute` and `onError` come from the replay video. Every `data` carries `mode: 'live' | 'replay'`. A recording that played to its end pauses with `reason: 'ended'`. `onStartBuffering` carries `seeking: true` when the wait comes from a seek.
- `liveReplayEvents`: events only this player knows:

| Event | `data` | Sent when |
|---|---|---|
| `onPlaybackModeChange` | `{ mode, content, playbackApi, reason }` | A mode is reached: live plays, the recording is loaded, or the offline screen is up. Never mid-switch. |
| `onPlaybackModeAvailabilityChange` | `{ live, replay, recording }` | What could be played changes |
| `onBeforePlaybackModeChange` | `{ reason, target }` | A switch starts. It ends with `onPlaybackModeChange`, or with `onFault` when it fails. |
| `onFault` | `{ fault }`, or `null` when it clears | An error the player can't recover from |
| `onStreamName` | `{ streamname }` | The stream name the recording is found by is known |
| `onQualityChange` | `{ width, height, name }` | The rendition on screen changes |

The values:

- `mode`: `live`, `replay` or `offline` (no live stream and no recording).
- `content`, on the recording: `live-dvr` (the running stream), `past-session` (a finished one) or `unknown`.
- `playbackApi`: `moq` or `mse` on live, `hls` on the recording, `null` offline.
- `live`: `true` (up), `false` (down) or `null` (not known yet). `false` followed by `true` means the live stream came back. Scrubbing back from a running stream leaves it `true`.
- `replay`: what the recording is (the values of `content`), `unavailable` when there is none, or `null` while it hasn't been checked yet.
- `recording`: `{ startTime, duration }`, when the recording started (epoch milliseconds) and how long it is (seconds). `duration` is `null` while the stream still runs; `recording` is `null` otherwise.
- `target`: `live` or `replay`, where the switch is heading.
- `reason`: why the mode was entered.

| `reason` | Means |
|---|---|
| `startup` | Live plays at load |
| `player-control` | The player's controls, or your own controls when they pass `{ reason: 'player-control' }` |
| `client` | Your code called `goLive()`, `goReplay()` or `skipBack()` |
| `live-unavailable` | The live stream ended or can't be reached: the recording, or offline without one |
| `live-denied` | The playback token was rejected: the recording, or offline without one |
| `replay-failed` | The recording couldn't play: live if it is up, otherwise offline |

The player reports a live stream that comes back but never leaves the recording on its own. To go live when the stream returns, do it only when the player left live by itself, so a viewer who chose the recording stays on it:

```js
let mode, live;
player.setup({
  source : { group: { id: '<STREAM_GROUP_ID_OR_STREAM_NAME>' } },
  liveReplayEvents : {
    onPlaybackModeChange (e) { mode = e.data; },
    onPlaybackModeAvailabilityChange (e) {
      const back = live === false && e.data.live === true;
      live = e.data.live;
      if (back && mode && mode.mode !== 'live' && mode.reason === 'live-unavailable') player.goLive();
    }
  }
});
```

### Upgrading from 1.x

Version 2 replaces the 1.x events and keeps no aliases for them. Pages that load `live-replay.1.min.js` keep working until you move them.

| 1.x | 2.x |
|---|---|
| `onModeChange`, `onOffline`, `onCurrencyChange` | `onPlaybackModeChange` (`mode`, `content`) |
| `onAvailabilityChange`, `onLiveAvailable`, `onReplayAvailable` | `onPlaybackModeAvailabilityChange` |
| `onTransition` | `onBeforePlaybackModeChange` |
| `onReplayPrompt` | The recording's `onPause` with `reason: 'ended'` |
| `goReplay(fraction)` | `goReplay({ at })`, `goReplay({ fromEnd })` or `goReplay({ wallClock })` |

## Good to know

- **Autoplay:** when the browser blocks playback with sound, the player starts muted and the mute icon shows it. Automatic switches (stream ended, access denied) land paused with **Watch replay**.
- **Back to live is faster on MOQ:** with MOQ the live player only pauses while the viewer watches the recording, so it resumes at once. With MSE it restarts.
- **Errors:** a panel names the kind of error (player, network, security, switch) with a short hint.
- **Live stream back:** noticed when the player reaches the stream by stream group or stream ID, not with a direct `source.h5live` source.
- **Captions:** with [AI Live Captions](/docs/cloud/live_captions) turned on, the same recording has caption files for every language.

## What can go wrong

| Problem | What to do |
|---|---|
| No seek bar on your own stream | Replay isn't on for the stream or organisation. In the Builder Hub, check **Replay** in the account menu; on **Off**, [contact support](/docs/cloud/support). A new stream also has no recording for its first 10–16 seconds. |
| No **Live Replay** step in **Add AI Captions/Translations** | Live replay isn't on for your organisation. [Contact support](/docs/cloud/support). |
| No replay after the stream | Replay was off for that run, or the replay is still being prepared. Wait 1–2 minutes. |
| You only see the demo in the Builder Hub | You're a guest. Create a free account to use replay on your own streams. |
| An earlier stream's recording isn't offered | It is older than 7 days. The player offers recordings for 7 days after they were made. |
| Your page's Live + Replay events stopped firing after moving to `live-replay.2.min.js` | Version 2 renamed them. See [Upgrading from 1.x](#upgrading-from-1x). |
| You wanted separate clips of key moments | That's [On-Demand Recording](/docs/realtime-api/realtime_api_recording). In the Builder Hub, open **Record your stream**. |

## Next steps

- [Live Processing](/docs/cloud/live_processing): record your streams for replay
- [On-Demand Recording](/docs/realtime-api/realtime_api_recording): record only the moments you choose
- [Player features](/docs/player/features): autoplay, fullscreen and more
- [Embed the player on your website](/docs/nanoplayer/nanoplayer_embed_detailed)

:::tip

**Try it in the Builder Hub:** open **Lab › Available now › Live & Replay Player** to rewind a live sample stream, no account needed. [Start for Free](https://builder.nanocosmos.net)

:::
