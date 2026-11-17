---
id: player/config
title: Player configuration reference
description: Every nanoStream Player v5 config key with type, default and meaning: source, entries, group, ABR options, playback, timeouts, style, events, tweaks and metrics.
updated: 2026-11-17
---

You configure the nanoStream Player with one object passed to `player.setup(config)`. This page lists every documented key for player version 5 (current release 5.1.0). For a working starting point, see [nanoStream Player: introduction & getting started](#/player/overview).

## Config structure

```js
var config = {
  source:   { group: {...} | entries: [...], startIndex, defaults, general, options },
  playback: { autoplay, automute, muted, latencyControlMode, faststart, reconnect: {...}, timeouts: {...}, ... },
  style:    { width, height, controls, scaling, ... },
  events:   { onReady, onPlay, onPause, onError, onStats, ... },
  tweaks:   { buffer: {...}, bufferDynamic: {...} },  // advanced, H5Live only
  metrics:  { accountId, accountKey, ... }            // optional, enables player analytics
};

var player = new NanoPlayer("playerDiv");
player.setup(config).then(function (config) { /* ready */ }, function (error) { /* setup failed */ });
```

`source` is required and must describe the stream either with `source.group` or with `source.entries`. Everything else is optional.

> [!IMPORTANT]
> If you set both `source.group` (with a non-empty `id`) and `source.entries`, the group wins and the entries are ignored. Use one or the other.

All keys are read at setup. To change a `playback` or `style` option, destroy the player and call `setup()` again. To change the stream, use `updateSource()` instead.

## source

| Key | Type | Default | Description |
|---|---|---|---|
| `source.group` | object | — | A stream group (stream plus ABR renditions). Recommended. See below. |
| `source.entries` | array of entry | — | One or more streams, configured individually. See [Entry object](#/player/config#entry-object). |
| `source.startIndex` | number | `entries.length - 1` (lowest quality) | Index of the entry to start with, `0` to `entries.length - 1`. Entries only; ignored for groups. An invalid index also falls back to the lowest quality. |
| `source.defaults.service` | string | — | `"bintu"`: fills in `h5live.server` and `h5live.rtmp.url` for every entry with the standard nanocosmos endpoints. Values you set explicitly in an entry win. |
| `source.general.serverDomain` | string | — | Replaces the host of all H5Live server URLs, including explicit ones. Highest priority. A fully qualified domain name, for example `bintu-play-eu.nanocosmos.de`. |
| `source.general.baseDomain` | string | — | Since 5.1.0. A root domain such as `example.com` (not a URL, not an FQDN). The player derives `play.example.com` (server), `https://api.example.com` (`group.apiurl`) and `telemetry.example.com` (`metrics.serverDomain`). Explicit lower-level values win. `nanocosmos.de` keeps the standard defaults. |
| `source.options` | object | — | Switching and ABR options. See [source.options](#/player/config#sourceoptions). |

<!-- VERIFY: The "Source defaults" page says `defaults.service` is obsolete in v5, but the v5 API reference and getting-started page still document and use it. -->

### source.group

| Key | Type | Default | Description |
|---|---|---|---|
| `group.id` | string | — | Stream group ID (UUID) from the Dashboard or the REST API. The group's passthrough stream name also works. |
| `group.apiurl` | string | `https://bintu.nanocosmos.de` | REST API URL the player uses to resolve the group. Only change it for a dedicated API host. |
| `group.startQuality` | string | `low` | Start rendition: `high`, `medium-high`, `medium`, `medium-low`, `low`. Mapped to an index by group size (table below). Unknown values fall back to `low`. |
| `group.security.jwtoken` | string | — | Playback token (JWT) for secure playback. See [Playback tokens](#/protect/tokens). |

<!-- VERIFY: The v5 API table lists `low` as the startQuality default, but its description says "if not set the general startIndex of the source will be used (default: 0 ~ 'high')". The player skill (code check of 5.0.13) confirms the group starts on the lowest rendition. Documented here as `low`. -->

`startQuality` to start index (index `0` = highest quality):

| Renditions | `high` | `medium-high` | `medium` | `medium-low` | `low` |
|---|---|---|---|---|---|
| 2 | 0 | 0 | 1 | 1 | 1 |
| 3 | 0 | 1 | 1 | 1 | 2 |
| 4 | 0 | 1 | 2 | 2 | 3 |
| 5 | 0 | 1 | 2 | 3 | 4 |

For a group, ABR is applied automatically (`deviationOfMean2`). You don't need `source.options.adaption`.

### Entry object

Each item in `source.entries` describes one stream. Use either `h5live` or `bintu`, not both.

| Key | Type | Default | Description |
|---|---|---|---|
| `index` | number | — | Position of the entry. Must match its position in the array, starting at `0`. Order entries by bitrate, highest first. |
| `label` | string | — | Your label, for example `"high"` |
| `tag` | string | — | Custom info about the entry |
| `info.bitrate` / `info.width` / `info.height` / `info.framerate` | number | `0` | Informational stream metadata |
| `hls` | string | — | An HLS playout URL |
| `h5live.rtmp.url` | string | — | RTMP playout URL including port and application, for example `rtmp://bintu-play.nanocosmos.de:80/play`. Filled in by `defaults.service`. |
| `h5live.rtmp.streamname` | string | — | The **playout** stream name, for example `XXXXX-YYYYY` |
| `h5live.server.websocket` | string | — | H5Live WebSocket URL |
| `h5live.server.hls` | string | — | H5Live HLS URL (required for iOS playback) |
| `h5live.server.progressive` | string | — | H5Live progressive download URL |
| `h5live.server.webtransport` | string | — | WebTransport URL. Required for MOQ playback on custom entries. |
| `h5live.security.jwtoken` | string | — | Playback token (JWT) for secure playback |
| `h5live.security.token` / `.expires` / `.options` / `.tag` | string | — | Legacy STS token fields (deprecated, use `jwtoken`) |
| `h5live.params` | object | — | Custom query parameters sent on the H5Live server connection, as key/value pairs |
| `h5live.token` | string | — | Account unlock token for pull mode from your own RTMP server only. Not a playback token. |
| `bintu.streamid` | string | — | Stream ID; the player resolves the endpoints via the REST API |
| `bintu.apiurl` | string | `https://bintu.nanocosmos.de` | REST API URL for `bintu.streamid` |

<!-- VERIFY: `h5live.security.jwtoken` and `h5live.server.webtransport` are missing from the entry table on the v5 API page, although JWT and MOQ docs use both. Ask the player team to add them. -->

### source.options

`source.options.switch` controls how `updateSource()` and `switchStream()` switch; `source.options.adaption` controls automatic ABR.

| Key | Type | Default | Description |
|---|---|---|---|
| `options.switch.method` | string | `"server"` | `"server"` or `"client"` |
| `options.switch.pauseOnError` | boolean | `false` | Stop playback if an error occurs during a switch |
| `options.switch.forcePlay` | boolean | `true` | Start playback after the switch even if the player was paused |
| `options.switch.timeout` | number | `20` | Seconds, 5–30. On expiry: error `4006` in `onUpdateSourceFail` / `onSwitchStreamFail`. |
| `options.switch.tag` | string | — | Your string, returned in all switch and update completion events |
| `options.switch.fastStart` | boolean | `false` | Deprecated. Don't use. |
| `options.adaption.rule` | string | see below | `"deviationOfMean2"` (ABR, recommended), `"deviationOfMean"` (ABR, earlier rule) or `"none"` (manual switching only) |
| `options.adaption.downStep` | number | `1` | Minimum number of quality steps in an ABR down-switch, `1` to `entries.length - 1` |
| `options.adaption.omitRenditions` | array | — | Renditions to leave out of ABR, as quality names (`"high"`, `"medium"`, …) or entry indexes (`0`, `1`, …). Manual switching still reaches them. |

<!-- VERIFY: switch.timeout default — the v5 config table says 20 s; the updateSource parameter description and the stream switching page say 10 s. Documented as 20. -->

Default `adaption.rule` in player v5 depends on the source:

| Source | Default rule |
|---|---|
| `source.group` | `deviationOfMean2` |
| `source.entries` with 3 or more entries | `deviationOfMean2` |
| `source.entries` with exactly 2 entries | `none`: the two entries don't auto-switch unless you set a rule |
| `source.entries` with 1 entry | Nothing to switch; the rule is ignored |

<!-- VERIFY: The v5 API table shows default "deviationOfMean2" while its description says "'none' (default)"; the v5 migration guide says the default changed to deviationOfMean2. The per-count behaviour (2 entries → none, 3+ → deviationOfMean2 with downStep 2) comes from the player skill's code check of 5.0.13, not from a docs page. -->

## playback

| Key | Type | Default (v5) | Description |
|---|---|---|---|
| `autoplay` | boolean | `true` | Start playback after setup |
| `automute` | boolean | `true` | If the browser blocks unmuted autoplay, start muted instead |
| `muted` | boolean | `false` | Start muted |
| `volume` | number | `1.0` | Initial volume, 0.0–1.0 |
| `latencyControlMode` | string | `"balancedadaptive"` | `"balancedadaptive"`, `"fastadaptive"` or `"classic"`. See [Latency & latency control modes](#/play/latency). |
| `faststart` | boolean | `true` | Shorter time to first frame. With ABR, start on a medium or lower rendition. |
| `enableMediaOverQuic` | boolean | `true` | Use MOQ where the browser supports it; otherwise fall back to WebSocket/MSE |
| `enableQuicConnectionProbe` | boolean | `true` | Test WebTransport/QUIC connectivity at setup; fall back if it fails. Keep it paired with `enableMediaOverQuic`. |
| `metadata` | boolean | `false` | Deliver in-stream metadata through `onMetaData` |
| `metadataLowDelay` | boolean | `true` | Prevents delayed metadata on iOS (HLS playback only). Requires `metadata: true`. |
| `videoId` | string or array | — | ID(s) of existing `<video>` element(s) to use instead of player-created ones. Two IDs only for HLS stream switching on iOS. Not used for MOQ, which renders to `<canvas>`. |
| `keepConnection` | boolean | `false` | Keep a permanent connection to the H5Live server. Not recommended for general use. |
| `allowSafariHlsFallback` | boolean | `false` | Let Safari on macOS use H5Live low-latency HLS where appropriate |
| `crossOrigin` | string | `"not-set"` | `"anonymous"`, `"use-credentials"` or `"not-set"`. Set `"anonymous"` to draw video frames to a canvas. |
| `mediaErrorRecoveries` | number | `3` | Automatic recoveries from media errors allowed per 60 seconds. `0` disables. |
| `enableWakeLock` | boolean | `true` | Keep the screen awake during playback |
| `manageAudioSessionType` | boolean | `true` | Since 5.0.11. Sets the iOS audio session to `playback` so audio plays with the silent switch on. |
| `reconnect.minDelay` | number | `2` | Seconds before the first reconnect attempt, minimum 1 |
| `reconnect.maxDelay` | number | `10` | Maximum seconds between attempts |
| `reconnect.delaySteps` | number | `10` | Steps until `maxDelay` is reached |
| `reconnect.maxRetries` | number | `10` | Maximum reconnect attempts. `0` disables reconnect. |
| `timeouts.connecting` | number | `5` | Seconds, 5–30, to establish the connection. Error `4106`. Must not exceed `timeouts.loading`. |
| `timeouts.loading` | number | `20` | Seconds, 10–60, from `play` to playing. Error `2001`. |
| `timeouts.buffering` | number | `20` | Seconds, 10–60, in buffering state. Error `2002`. |

<!-- VERIFY: playback.automute — the v5 API table lists default `true`, but its description still says "(default: false)". The v5 migration guide confirms true. -->

> [!TIP]
> Browsers only autoplay muted. Keep `autoplay: true` with `automute: true` so the player tries with sound first and falls back to muted. See [Player features](#/player/features).

## style

| Key | Type | Default | Description |
|---|---|---|---|
| `width` | string | `"640px"` | Pixels, percent or `"auto"` (fill the parent element) |
| `height` | string | — | Pixels, percent or `"auto"` |
| `aspectratio` | string | `"16/9"` | For example `"4/3"`. Needs `width` or `height`. |
| `controls` | boolean | `true` | Show the control bar |
| `interactive` | boolean | `true` | React to click and touch |
| `view` | boolean | `true` | Player UI (controls, icons, overlays). `false` leaves a plain `<video>` or `<canvas>`. |
| `scaling` | string | `"letterbox"` | `"letterbox"`, `"fill"` or `"crop"` |
| `keepFrame` | boolean | `true` | Show the last frame after pause |
| `displayAudioOnly` | boolean | `true` | Show an audio symbol for audio-only streams |
| `audioPlayer` | boolean | `false` | Render as an audio player (default size 640 × 51 px) |
| `displayMutedAutoplay` | boolean | `true` | Show a muted symbol after muted autoplay |
| `fullScreenControl` | boolean | `true` | Show the fullscreen button |
| `centerView` | boolean | `true` | Icons and animations in the centre of the player |
| `backgroundColor` | string | `"black"` | Any CSS colour |
| `fullScreenBackgroundColor` | string | `"inherit"` | Background in fullscreen; inherits `backgroundColor` |
| `symbolColor` | string | `"rgba(244,233,233,1)"` | Colour of icons in controls and centre view |
| `controlBarColor` | string | `"rgba(0,0,0,0.5)"` | Control bar colour |
| `buttonAnimation` | boolean | `true` | Animate buttons on hover and click |
| `buttonHighlighting` | boolean | `true` | Highlight buttons on hover |
| `buttonCursor` | string | `"pointer"` | Any CSS cursor value |
| `poster` | string | — | Image shown before and after playback |

## events

Pass handler functions in `config.events`. Every handler receives an event object with `name`, `player`, `id`, `version`, `state` and `data`.

| Event | Fires when |
|---|---|
| `onReady` | Setup succeeded and the player is ready |
| `onLoading` | The player tries to play |
| `onPlay` | Playback started. `data.stats` has startup timings. |
| `onPause` | Playback paused. `data.reason` says why. |
| `onStartBuffering` / `onStopBuffering` | Buffering started / ended |
| `onError` | An error occurred. `data.code`, `data.message`. |
| `onWarning` | Something unexpected happened but playback works |
| `onStats` | New playback statistics in `data.stats` |
| `onStreamInfo` / `onStreamInfoUpdate` | Stream info available / changed |
| `onMetaData` | In-stream metadata received (needs `playback.metadata: true`) |
| `onMute` / `onUnmute` / `onVolumeChange` | Audio state changed |
| `onUpdateSourceInit` / `Success` / `Fail` / `Abort` | `updateSource()` lifecycle |
| `onSwitchStreamInit` / `Success` / `Fail` / `Abort` | Stream switch lifecycle (manual or ABR) |
| `onServerInfo` | H5Live server info available |
| `onFullscreenChange` | Fullscreen entered or left (`data.entered`) |
| `onActiveVideoElementChange` | The active `<video>` element was created or changed |
| `onDestroy` | The player was destroyed |

Full event payloads, player states and pause reasons: [Events & error codes](#/player/events-errors).

## tweaks

Low-level buffer tuning for H5Live playback in `classic` latency mode. Changing these values can make playback unstable. With `balancedadaptive` or `fastadaptive`, leave `tweaks.buffer` unset.

| Key | Default | Description |
|---|---|---|
| `tweaks.buffer.min` | `0.2` | Seconds. On underrun to this level, the player buffers until `start`. |
| `tweaks.buffer.start` | `0.5` | Seconds of buffer to start playback |
| `tweaks.buffer.target` | `1.2` | Seconds the player aims for |
| `tweaks.buffer.limit` | `1.7` | Seconds at which smooth latency reduction towards `target` begins |
| `tweaks.buffer.max` | `8.0` | Seconds at which the player hard-seeks to `target` |
| `tweaks.bufferDynamic.offsetThreshold` | — | Seconds between two bufferings below which the buffer grows by `offsetStep` |
| `tweaks.bufferDynamic.offsetStep` | — | Seconds to grow (and to shrink during cooldown) |
| `tweaks.bufferDynamic.cooldownTime` | — | Time to check for stable playback before shrinking back |

Values must ascend: `min` < `start` < `target` < `limit` < `max`, with clear gaps between them.

> [!WARNING]
> Keep the defaults unless support recommends otherwise. Contact support before tuning buffers.

## metrics

Add a `metrics` block to send player analytics to [nanoStream Analytics](#/analytics/overview). Without it, the player sends no metrics, and playtime, latency, startup and buffering data stay empty for that page. Playback works either way.

| Key | Required | Description |
|---|---|---|
| `metrics.accountId` | Yes | Metrics account ID provided by nanocosmos |
| `metrics.accountKey` | Yes | Metrics account key provided by nanocosmos |
| `metrics.userId` | No | Your viewer ID, for filtering by user |
| `metrics.eventId` | No | Your event ID (webinar, auction, match), for filtering by event |
| `metrics.statsInterval` | No | Seconds between stats reports, minimum 5, default 10 |
| `metrics.customField1` … `customField10` | No | Your own values |
| `metrics.serverDomain` | No | Custom metrics server domain (FQDN). Since 4.31.0. |

<!-- VERIFY: How customers get their metrics accountId/accountKey today (old docs: "provided by nanocosmos" / sign up; support skill: request from nanocosmos contact). The player skill states a shared nanocosmos-wide reporting key is valid for all organisations; confirm whether that may be documented publicly. -->

## Complete example

```js
var config = {
  source: {
    group: {
      id: "xxxxxxxx-zzzz-yyyy-aaaa-aaabbbcccddd",
      startQuality: "medium",
      security: { jwtoken: "<YOUR_JWT>" }   // omit for public playback
    }
  },
  playback: {
    autoplay: true,
    automute: true,
    muted: false,
    faststart: true,
    latencyControlMode: "balancedadaptive",
    reconnect: { minDelay: 2, maxDelay: 10, delaySteps: 10, maxRetries: 10 },
    timeouts: { connecting: 5, loading: 20, buffering: 20 }
  },
  style: {
    width: "auto",
    height: "auto",
    scaling: "letterbox",
    symbolColor: "#ffffff",
    controlBarColor: "rgba(0,0,0,0.5)"
  },
  events: {
    onPlay:  function (e) { console.log("playing"); },
    onPause: function (e) { console.log("paused: " + e.data.reason); },
    onError: function (e) { console.log(e.data.code + " " + e.data.message); }
  },
  metrics: {
    accountId: "<YOUR_METRICS_ACCOUNT_ID>",
    accountKey: "<YOUR_METRICS_ACCOUNT_KEY>",
    eventId: "event1"
  }
};
```

## Common mistakes

| Mistake | Effect | Fix |
|---|---|---|
| `group.jwtoken` or `h5live.jwtoken` | Token ignored, secure playback fails | Use `group.security.jwtoken` / `h5live.security.jwtoken` |
| Ingest stream name in `rtmp.streamname` | Nothing plays | Use the playout name from the stream record |
| `source.startIndex` with `source.group` | No effect | Use `group.startQuality` |
| Two entries, no `adaption.rule` | No automatic switching | Set `rule: "deviationOfMean2"` |
| Custom `server` without `webtransport` | No MOQ for that entry | Add the `webtransport` URL or use `defaults.service` |
| `style.scaling: "resize"` or `"original"` | Invalid in v5 | Use `letterbox`, `fill` or `crop` |
| `tweaks.buffer` with an adaptive latency mode | Unstable latency control | Remove `tweaks.buffer` |
| Changing the play domain to a secure host because a token is present | Playback fails | Keep the domain; just add `security.jwtoken` |

## Next steps

- [Player features](#/player/features): how to use these options in practice
- [Events & error codes](#/player/events-errors): payloads and recovery
- [Latency & latency control modes](#/play/latency): choose a latency mode
- [Migration & legacy versions](#/player/migration): what changed from v4
