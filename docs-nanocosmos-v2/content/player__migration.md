---
id: player/migration
title: Migration & legacy versions (v4 → v5)
description: Upgrade the nanoStream Player from v4 to v5: changed defaults, removed features, MOQ canvas rendering, a migration checklist, and notes on legacy v4 and STS tokens.
updated: 2026-11-17
---

nanoStream Player version 5 adds MOQ (Media over QUIC) playback and changes several defaults. Most v4 configs keep working, but some behave differently without throwing an error. This page lists every change and gives you a checklist for the upgrade.

## Upgrade in four steps

1. Change the script URL from `nanoplayer.4.min.js` to `nanoplayer.5.min.js`:

   ```html
   <script src="https://demo.nanocosmos.de/nanoplayer/api/release/nanoplayer.5.min.js"></script>
   ```

2. Go through [Changed defaults](#/player/migration#changed-defaults) and set any value you relied on explicitly.
3. Remove features that no longer exist (see [Removed in v5](#/player/migration#removed-in-v5)).
4. Test on real devices, with MOQ on and off, and check your error handling and analytics.

## Changed defaults

A v4 config that doesn't set these keys behaves differently under v5:

| Key | v4 default | v5 default | Effect |
|---|---|---|---|
| `playback.latencyControlMode` | `"classic"` | `"balancedadaptive"` | The player adapts latency to stream and network conditions |
| `playback.automute` | `false` | `true` | Blocked unmuted autoplay now falls back to muted playback |
| `playback.faststart` | `false` | `true` | Shorter time to first frame |
| `source.startIndex` | `0` (highest quality) | `entries.length - 1` (lowest quality) | Multi-entry sources start on the lowest rendition |
| `source.options.adaption.rule` | `"none"` | `"deviationOfMean2"` | ABR is on when more than one stream is available |

To keep v4 behaviour, set the old values explicitly:

```js
var config = {
  source: {
    entries: [ /* ... */ ],
    startIndex: 0,
    options: { adaption: { rule: "none" } }
  },
  playback: {
    latencyControlMode: "classic",
    automute: false,
    faststart: false
  }
};
```

> [!NOTE]
> Sources describe the v5 ABR default in different ways. The v5 migration guide says the default changed to `deviationOfMean2`. In practice the default depends on the source: groups and lists of three or more entries use `deviationOfMean2`, while a list of exactly two entries uses `none` and doesn't switch automatically unless you set the rule. If you depend on a specific behaviour, set `options.adaption.rule` explicitly.

<!-- VERIFY: Contradictory v5 defaults across sources. (1) adaption.rule: v5 API table default "deviationOfMean2", its description says "'none' (default)", the migration guide says "deviationOfMean2", the player skill (code check 5.0.13, Redmine #50132) says 2 entries → none, 3+ entries → deviationOfMean2 with downStep 2, group → deviationOfMean2. (2) automute: v5 API table default true, description says "(default: false)". (3) group.startQuality: table default "low", description says default index 0 ~ "high". (4) latencyControlMode and faststart: the feature pages (latency control modes, fast start) still call "classic" the default and say fast start is disabled by default — both are v4 statements. (5) switch.timeout: 20 s in the v5 config table, 10 s in the updateSource description and stream switching page. Ask the player team to confirm and fix the API page. -->

## New in v5

| Key | Default | Description |
|---|---|---|
| `playback.enableMediaOverQuic` | `true` | MOQ playback, with automatic fallback to WebSocket/MSE |
| `playback.enableQuicConnectionProbe` | `true` | Tests QUIC connectivity at setup to pick the best technology |
| `playback.volume` | `1.0` | Initial volume, 0.0–1.0 |
| `playback.manageAudioSessionType` | `true` | Since 5.0.11. iOS audio plays with the silent switch on. |
| `source.general.baseDomain` | — | Since 5.1.0. One root domain for player, API and metrics hosts. |

With `source.group`, `bintu.streamid` or `defaults.service: "bintu"`, MOQ works without changes. With custom server URLs, add `h5live.server.webtransport` to each entry, or MOQ isn't available for that entry:

```js
server: {
  websocket: "wss://bintu-h5live.nanocosmos.de:443/h5live/stream/stream.mp4",
  hls: "https://bintu-h5live.nanocosmos.de:443/h5live/http/playlist.m3u8",
  progressive: "https://bintu-h5live.nanocosmos.de:443/h5live/http/stream.mp4",
  webtransport: "https://bintu-h5live.nanocosmos.de:443/h5live/stream/stream.mp4"
}
```

## Canvas instead of video element (MOQ)

MOQ playback renders to a `<canvas>`, not an HTML5 `<video>` element. This matters if your code:

- binds the player to an existing video element with `playback.videoId`,
- reads frames from the video element (snapshots, overlays, effects),
- styles or measures the `<video>` element directly.

Your options:

- Disable MOQ with `playback.enableMediaOverQuic: false` to keep MSE playback with a `<video>` element.
- Style the player container (`#playerDiv`) instead of the media element.
- Stay on v4 if you can't remove the video element dependency.

Since 5.0.7, a MOQ canvas with `style.view: false` displays the same way as a video element in MSE/HLS playback.

## Removed in v5

| Removed | Replacement |
|---|---|
| Flash Player fallback | None. Stay on v4 if you need it. |
| Native HLS on iOS below 10 | None. Stay on v4 if you need it. |
| Internet Explorer 11 | Use a current browser, or stay on v4 |
| `style.scaling: "resize"` and `"original"` | Use `"letterbox"`, `"fill"` or `"crop"` |

## Analytics after the upgrade

Since Analytics API version 2.36.0, MOQ playback is reported under `/v2/moq/*` and `/v2/h5live/*` covers WebSocket/MSE playback only. After upgrading, part of your audience moves to MOQ, so H5Live figures alone drop. Add both route groups for a total. See [Analytics API](#/api/analytics).

## Migration checklist

- [ ] Script URL points to `nanoplayer.5.min.js`
- [ ] `latencyControlMode`, `automute`, `faststart`, `startIndex` and `adaption.rule` set explicitly where you depend on them
- [ ] Two-entry `source.entries` lists have an explicit `adaption.rule` if they should switch automatically
- [ ] Custom `h5live.server` objects include `webtransport`
- [ ] No `style.scaling: "resize"` or `"original"`
- [ ] Code that uses `videoId` or reads the `<video>` element tested with MOQ, or MOQ disabled
- [ ] Embed URLs use embed v2.0.0 (see below)
- [ ] Dashboards and reports read both `/v2/h5live/*` and `/v2/moq/*`

## Embed player v2.0.0

The hosted iframe embed moved to version 2.0.0 together with player v5. It loads `nanoplayer.5.min.js` and checks types strictly: only the strings `true` and `false` count as booleans. A v1.x URL with `playback.metadata=1` or `playback.autoplay=0` silently loses those settings. Replace `1`/`0` with `true`/`false`. See [Embed the player](#/play/embed).

## Legacy v4

Player v4 is the legacy version. The latest v4 release is 4.31.2 (stability fixes for iOS playback and `group.startQuality` selection). Use it only if you depend on something v5 removed.

```html
<script src="https://demo.nanocosmos.de/nanoplayer/api/release/nanoplayer.4.min.js"></script>
```

<!-- VERIFY: Confirm v4 support status (maintenance / end-of-life date) and whether the legacy v4 API reference stays published under help/legacy. -->

Older v4 features you may still meet in existing code:

| Legacy pattern | Current approach |
|---|---|
| Single stream in `source.h5live` (pre-4.3) | Use `source.entries` with one entry, or `source.group` |
| STS security tokens (`security.token`, `expires`, `options`, `tag`) | Deprecated. Use JWT playback tokens in `security.jwtoken`. See [Playback tokens](#/protect/tokens). |
| `options.switch.fastStart` | Deprecated. Use `playback.faststart`. |
| `latencyControlMode: "classic"` with custom `tweaks.buffer` | Prefer `balancedadaptive` with default buffers |

More retired products and pages: [Legacy & retired docs](#/help/legacy).

## Next steps

- [Player configuration reference](#/player/config): all v5 keys and defaults
- [Player features](#/player/features): MOQ, fast start and ABR in practice
- [Release notes](#/help/releases): what changed in each player version
