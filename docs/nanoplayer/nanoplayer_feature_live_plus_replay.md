---
id: nanoplayer_feature_live_plus_replay
title: Live + Replay
sidebar_label: Live + Replay
---

## Overview

The **Live + Replay** player plays a live stream **and its recording** in one frame.
Viewers can go back in time during a live event, return to the live edge, and keep watching the recording after the event has ended.
The player detects which of these is possible and switches on its own.

It combines two playback engines:

| Mode       | Engine            | Description                                                                                                                   |
| ---------- | ----------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| **Live**   | nanoStream Player | Ultra-low latency playback of the live edge (MOQ or MSE), with ABR across the stream group's renditions.                      |
| **Replay** | hls.js            | Playback of the recording from the nanocosmos VOD storage: the growing DVR while live runs, the finished recording afterwards. |

Only one of the two is on screen at a time. Your nanoPlayer configuration (source, playback, style, events) is reused as it is; the player adds the recording and the switching.

---

## Live, Replay and Offline

At start-up the player checks the live stream and its recording, then picks what to show:

| Live stream | Recording                                    | The player shows                                                      | Status                |
| ----------- | -------------------------------------------- | --------------------------------------------------------------------- | --------------------- |
| running     | this broadcast's, growing                    | Live, with seek bar and back 10 s                                     | Live                  |
| running     | none yet                                     | Live only — the seek bar unlocks once the recording appears           | Live (no replay)      |
| running     | only an earlier broadcast's, up to 7 days old | Live, with a _Last broadcast_ button instead of the seek bar          | Live                  |
| ended       | available, up to 7 days old                  | The recording, paused at its start, with a _Watch replay_ button      | Replay (past session) |
| ended       | none, or older than 7 days                   | Offline screen                                                        | Offline               |

A recording older than 7 days counts as no recording. This limit is built in.

### While watching

- **Scrub back** on the seek bar (or press back 10 s): the player switches from live to the recording, at that point. Status: _Replay_.
- **Return to live**: click the Live badge, or drag the seek bar to its end. Playback resumes at the live edge in the quality you were watching.
- **The live stream ends** while you watch live: the player moves to the recording, paused, with _Watch replay_. Without a recording it shows the offline screen.
- **The live stream starts again** while you watch the recording or the offline screen: the Live badge (or a _Back to Live_ button on the offline screen) appears. The player never pulls you out of a recording on its own.
- **An earlier broadcast** (recording is off for the one that is live): seeking back from live would land days back, so the seek bar and back 10 s are off. The _Last broadcast_ button opens that recording at its start; its tooltip gives the date and length.

:::info
On the demo page the transport is shown above the status: **Live-MoQ** or **Live-MSE** for live, **REPLAY** for the recording.
:::

---

## Controls

The control bar is nanoPlayer's (same icons, sizes and 5 s auto-hide), with additions for replay:

![The control bar at the live edge: seek bar, play/pause, mute, volume, back 10 s, Live badge, fullscreen](/img/player_controlbar.png)

- **Seek bar**: shown above the buttons once a recording exists. Drag or click to jump into the recording; releasing in the last 1 % goes back to live. Arrow keys move 2 %, Home / End jump to the start / live. The played part is orange at the live edge and blue on the recording (both can be changed, see [Styling](#styling)).
- **Back 10 s**: left of the Live badge, shown while a recording exists. On the recording it goes back 10 seconds from the current position, or to the start when that is closer; a recording that has finished plays again. From live it switches to the recording 10 seconds before its end (see [Recording Timing](#recording-timing)).
- **Last broadcast**: in the place of back 10 s, while live plays and the only recording is an earlier broadcast's. Opens it at its start.
- **Live badge**: highlighted and not clickable while you watch live. On the recording of a running stream it is dimmed and takes you back to live. Hidden when the stream has ended.
- **Time**: the position in the recording. Hidden at the live edge.
- **Centre button**: _Play_ when paused, _Watch replay_ at the end of a recording or after an automatic switch to it.

---

## Recording Timing

The recording is written in segments. Its newest part is the last finished segment, so it **trails the live edge by about one segment**:

```text
recording start        back 10 s from live     recording end   live edge
      |========================|========================|- - - - - -|
                                                        <- ≈ 1 segment ->
```

- **From live, the closest point in the recording** is its end, about one segment behind live. Back 10 s from live lands about 15–20 s behind live.
- **On the seek bar** the smallest step is 1 % of the recording: 6 s on 10 minutes, 36 s on an hour. Back 10 s is the precise step for longer recordings.
- **Within the recording** seeking is exact: you land where you point.
- **A growing recording** is followed as it is written: the player picks up each new segment as soon as it appears.
- **A new stream** has no recording for its first 10–16 seconds. The player looks for it again after 12, 36 and 84 seconds and unlocks the seek bar once it is there.

---

## Getting Started

### On the demo page

Add your stream to the page URL:

```text
# bintu stream group, by group id or streamname (ABR live)
?group.id=<stream group id or streamname>

# or direct to the live server, single rendition
?entry.streamname=<streamname>

# secure live stream
?group.id=<…>&group.security.jwtoken=<jwt>
```

### In your page

Load nanoPlayer, hls.js and the Live + Replay player, then create it like a nanoPlayer, with your nanoPlayer configuration:

```html
<script src="https://demo.nanocosmos.de/nanoplayer/api/release/nanoplayer.5.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/hls.js@1.7.3/dist/hls.min.js"></script>
<script src="https://demo.nanocosmos.de/nanoplayer/live-replay/live-replay.2.min.js"></script>

<div id="player"></div>
<script>
    const player = new LiveReplay.LiveReplayPlayer('player');
    player.setup({
        source : { group: { id: '<stream group id>' } },   // your nanoPlayer config
        style  : { seekBarLiveColor: '#e5883c', seekBarReplayColor: '#408bc3' },
        events : { onPlay (e) { console.log('playing', e.data.mode); } },
        liveReplayEvents : { onPlaybackModeChange (e) { console.log('now', e.data.mode); } }
    });
</script>
```

`live-replay.2.min.js` always serves the latest 2.x release. To pin one version, load `live-replay.<version>.min.js`, for example `live-replay.2.0.0.min.js`.

The recording is found on its own, on the nanocosmos VOD storage. Add `replay: { baseUrl }` only to read it from somewhere else.

:::tip
`layout: 'fill'` makes the player fill its container, for iframes.
:::

### Methods

`play()`, `pause()`, `playPause()`, `goLive()`, `goReplay(target)`, `skipBack(seconds)`, `replayFromStart()`, `setVolume(v)`, `toggleMute()`, `destroy()`.

`goReplay(target)` goes to a place on the recording, from live or on it. Places are in seconds:

| `target`              | Goes to                                                      |
| --------------------- | ------------------------------------------------------------ |
| `{ at: 600 }`         | 600 s into the recording                                     |
| `{ fromEnd: 30 }`     | 30 s before its end (on a growing recording: 30 s behind live) |
| `{ wallClock: date }` | the moment broadcast at that time (a `Date` or epoch ms)     |
| none                  | its start                                                    |

A place outside the recording is kept inside it. `goLive`, `goReplay` and `skipBack` take a second argument, `{ reason: 'player-control' }`, when your own controls make the switch (see [Events](#events)).

### Properties

Read-only, for the recording on screen (`null` on live and offline):

- `currentTime`: the playhead, in seconds
- `duration`: the recording's length, in seconds (it grows while live runs)
- `buffered`: where the buffered part ahead of the playhead ends, in seconds
- `wallClock`: a `Date`, when the moment on screen was broadcast

---

## Your Own Controls

With `style: { controls: false }` the player draws only the picture: no control bar, no seek bar, no switch or offline screen. It fills its container, so give the container a size. Your page draws the controls from the methods, properties and events above:

```js
player.setup({
    source : { group: { id: '<stream group id>' } },
    style  : { controls: false },
    liveReplayEvents : {
        onPlaybackModeChange (e) { /* 'live' | 'replay' | 'offline': show the matching controls */ },
        onBeforePlaybackModeChange (e) { /* a switch started: show a spinner */ }
    }
});

liveButton.onclick = () => player.goLive({ reason: 'player-control' });
backButton.onclick = () => player.skipBack(10, { reason: 'player-control' });
```

`player.replayControls` is `{ seek, lastBroadcast }`: what to offer for the recording right now, by the same rules as the built-in controls. `seek` means a timeline and back 10 s; `lastBroadcast` means a _Last broadcast_ button (`goReplay({ at: 0 })` opens it). Read it in the event handlers.

---

## Styling

The player reads nanoPlayer's own colour options, so one `style` block colours both modes. Any CSS colour works.

| Option                      | Default               | Colours                              |
| --------------------------- | --------------------- | ------------------------------------ |
| `symbolColor`               | `rgba(244,233,233,1)` | icons, time, Live badge              |
| `controlBarColor`           | `rgba(0,0,0,0.5)`     | the control bar                      |
| `backgroundColor`           | `black`               | frame and offline screen             |
| `fullScreenBackgroundColor` | as `backgroundColor`  | the frame in fullscreen              |
| `seekBarLiveColor`          | `#e5883c`             | seek bar and handle at the live edge |
| `seekBarReplayColor`        | `#408bc3`             | seek bar and handle on the recording |

In a URL they are `style.<option>=<colour>`, with `#` written as `%23`:

```text
&style.seekBarLiveColor=%23ff0000&style.seekBarReplayColor=%2300c878
```

:::info
The `seekBarColor` still works and colours both modes.
:::

---

## Events

Events have nanoPlayer's shape, `{ name, player, data }`, from two blocks:

- **`events`**: your nanoPlayer events, in both modes. On the recording, `onPlay`, `onPause`, `onStartBuffering`, `onStopBuffering`, `onVolumeChange`, `onMute`, `onUnmute` and `onError` come from the replay video. Every `data` carries `mode: 'live' | 'replay'`. A recording that played to its end pauses with `reason: 'ended'`; `onStartBuffering` carries `seeking: true` when the wait comes from a seek.
- **`liveReplayEvents`**: what only this player knows:

| Event                              | `data`                                    | Sent when                                                                                     |
| ---------------------------------- | ----------------------------------------- | --------------------------------------------------------------------------------------------- |
| `onPlaybackModeChange`             | `{ mode, content, playbackApi, reason }`  | a mode is reached: live plays, the recording is loaded, or the offline screen is up. Never mid-switch |
| `onPlaybackModeAvailabilityChange` | `{ live, replay, recording }`             | what could be played changes                                                                  |
| `onBeforePlaybackModeChange`       | `{ reason, target }`                      | a switch starts. It ends with `onPlaybackModeChange`, or with `onFault` when it fails          |
| `onFault`                          | `{ fault }`, or `null` when it clears     | an error the player cannot recover from                                                       |
| `onStreamName`                     | `{ streamname }`                          | the stream name the recording is found by is known                                            |
| `onQualityChange`                  | `{ width, height, name }`                 | the rendition on screen changes                                                               |

The values:

- `mode`: `live`, `replay` or `offline` (no live and no recording).
- `content`, on the recording: `live-dvr` (the running broadcast), `past-session` (a finished one) or `unknown`.
- `playbackApi`: `moq` or `mse` on live, `hls` on the recording.
- `live`: `true` (up), `false` (down) or `null` (not known yet). `false` followed by `true` means live came back. Scrubbing back from a running stream leaves it `true`.
- `replay`: what the recording is (the values of `content`), `unavailable` when there is none, or `null` while it has not been checked yet.
- `recording`: `{ startTime, duration }`, when the recording started (epoch ms) and how long it is (seconds). `duration` is `null` while the broadcast still runs; `recording` is `null` when there is no recording.
- `target`: `live` or `replay`, where the switch is heading.
- `reason`: why the mode was entered:

| `reason`           | Means                                                                                     |
| ------------------ | ----------------------------------------------------------------------------------------- |
| `startup`          | live plays at load                                                                        |
| `player-control`   | the player's controls, or your own controls when they pass `{ reason: 'player-control' }` |
| `client`           | your code called `goLive()`, `goReplay()` or `skipBack()`                                 |
| `live-unavailable` | live ended or can't be reached: the recording, or offline when there is none              |
| `live-denied`      | the live token was rejected: the recording, or offline when there is none                 |
| `replay-failed`    | the recording couldn't play: live if it is up, otherwise offline                          |

**Live coming back** is reported, not acted on: the player never leaves the recording on its own. To go live when live returns, do it only when the player left live by itself, so a viewer who chose the recording stays on it:

```js
let mode, live;
player.setup({
    source : { group: { id: '<stream group id>' } },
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

Version 2 replaces the 1.x events and has no aliases for them. Pages on `live-replay.1.min.js` keep working until they move.

| 1.x                                                            | 2.x                                                 |
| -------------------------------------------------------------- | --------------------------------------------------- |
| `onModeChange`, `onOffline`, `onCurrencyChange`                | `onPlaybackModeChange` (`mode`, `content`)          |
| `onAvailabilityChange`, `onLiveAvailable`, `onReplayAvailable` | `onPlaybackModeAvailabilityChange`                  |
| `onTransition`                                                 | `onBeforePlaybackModeChange`                        |
| `onReplayPrompt`                                               | the recording's `onPause` with `reason: 'ended'`    |
| `goReplay(fraction)`                                           | `goReplay({ at })`, `{ fromEnd }` or `{ wallClock }` |

---

## Good to Know

- **Autoplay**: when the browser blocks playback with sound, the player starts muted; the mute icon shows it. Automatic switches (stream ended, access denied) land paused with _Watch replay_. See also [Autoplay](./nanoplayer_autoplay).
- **Back to live is faster on MOQ**: on [MOQ](./nanoplayer_feature_moq) the live player is only paused while you watch the recording, so it resumes at once. On MSE it is restarted.
- **Errors**: a panel names the kind (player, network, security, switch) with a short hint.