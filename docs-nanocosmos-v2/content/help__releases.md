---
id: help/releases
title: Release notes
description: The latest version of each nanocosmos component, what changed recently, and where to download the nanoStream Player and Webcaster packages.
updated: 2026-11-17
---

This page lists the current version of each nanocosmos component and summarises recent releases. The platform itself (ingest, transcoding, delivery) is updated continuously by nanocosmos and has no version for you to install. You only update the libraries you embed: the nanoStream Player and the nanoStream Webcaster.

## Latest versions

| Component | Latest version | Notes |
|---|---|---|
| nanoStream Player | 5.1.0 | Current major version. MOQ (Media over QUIC) playback since 5.0.0 |
| nanoStream Player v4 (legacy) | 4.31.2 | Maintenance releases only. See [Legacy & retired docs](#/help/legacy) |
| nanoStream Webcaster | 6.2.4 (2026-08-26) | Current major version is v6 |
| Analytics API | 2.36.0 | MOQ playback statistics |
| Analytics dashboard | 2.34.0 | New MOQ page |
| nanoStream Dashboard | v5 | Web console; no version to install |

<!-- VERIFY: release dates for nanoStream Player 5.1.0 / 4.31.2 and Analytics 2.36.0 / 2.34.0 are not stated on the source pages (page "last updated" dates: Player 5.1.0 = 2026-10-30, Player 4.31.2 = 2026-05-20, Analytics = 2026-11-03). -->

## nanoStream Player

### 5.1.0 (latest)

- **Added:** `config.source.general.baseDomain` lets you set all non-default domains with one value, instead of configuring each domain separately.
- **Fixed:** the screen wake lock is renewed after the browser has released it.
- **Improved:** configuration warning events during player setup.

### Recent 5.0.x releases

| Version | Summary |
|---|---|
| 5.0.13 | Fixes stalls in MSE playback caused by specific SourceBuffer errors; media error recovery now restores playback |
| 5.0.11 | MOQ: unmuted audio when the iOS silent switch is on; faster first ABR switch-up |
| 5.0.10 | MOQ: better compatibility with H.264 "High 10" and "High 4:2:2" streams in Safari on macOS and iOS |
| 5.0.9 | Fixes stuck playback when resuming muted MSE playback after background suspension (notably iOS 26.4); fixes `group.startQuality` matching |
| 5.0.8 | Fixes growing memory use in MOQ playback when audio stays muted from the start |
| 5.0.7 | Consistent video scaling for MOQ playback when `style.view` is `false` |
| 5.0.6 | **Mandatory for 5.0.x:** fixes invisible video in MOQ fullscreen on iOS 26.4 and later |
| 5.0.5 | Fixes gradual audio delay in MOQ after repeated stream switches; more robust `config.source.general.serverDomain` parsing |
| 5.0.4 | More resilient error recovery; fixes a black screen during recovery in MSE and HLS modes and a start error with MOQ but no `server.webtransport` URL |
| 5.0.3 | Fixes for loading timeout and fast-start buffering; new `playback.enableWakeLock` keeps mobile screens on during MOQ playback |
| 5.0.2 | Fixes secure token playback on iOS 17.1 and earlier in H5Live-HLS mode (error `4200`) |
| 5.0.1 | Fixes occasional audio lag in MOQ with large fast-start buffers |
| 5.0.0 | **Breaking.** Introduces MOQ playback, faster defaults and automatic ABR; removes the Flash and iOS 9 native-HLS fallbacks and older scaling modes |

> [!IMPORTANT]
> 5.0.0 is a breaking release. If you're moving from v4, follow [Migration & legacy versions (v4 → v5)](#/player/migration).

### Downloads

Release packages for the nanoStream Player are hosted on the nanocosmos file server:

- Latest release: https://files.nanocosmos.de/index.php/s/2tpCzgRjNEZDzeP
- Latest 5.x: https://files.nanocosmos.de/index.php/s/y4e2axW7s8qEtJb
- Latest 4.x (legacy): https://files.nanocosmos.de/index.php/s/4nndC45mcB6oSa6

See [nanoStream Player: introduction & getting started](#/player/overview) for how to load the player.

## nanoStream Webcaster

### 6.2.4 (2026-08-26, latest)

A maintenance release for audio-only and video-only broadcasts.

- **Fixed:** the SDK now asks only for the device permission you actually use. Before, it always requested camera and microphone, so a missing or denied camera could block an audio-only webcast.
- **Fixed:** listing microphones no longer depends on camera access, and the other way round.
- **Samples:** the main sample shows an audio-only indicator and requests permissions to match the selected mode.

### Earlier v6 releases

| Version | Summary |
|---|---|
| 6.2.0 (2024-07-15) | More error codes; more detailed session metrics; sample and metrics fixes |
| 6.1.0 (2024-04-10) | Automatic reconnection; fixes for `dispose()`, muted tracks and `isMuted` |
| 6.0.2 (2023-12-04) | First public v6 release |

### Downloads

- Package 6.2.4: https://files.nanocosmos.de/index.php/s/r5fmJZ8soPaeRRA
- Source and samples: https://github.com/nanocosmos/webcaster

Moving from v5? See [Webcaster API reference & v5 → v6 migration](#/webcaster/api).

## nanoStream Analytics

### Analytics API 2.36.0 (latest)

- **Added:** routes for MOQ playback statistics under `/v2/moq/*`: views and playtime by OS and browser, playtime, latency, startup time and buffering ratio time series (overall and per stream), error codes and stop reasons.
- **Changed:** `/v2/h5live/*` routes now cover WebSocket/MSE playback only. MOQ playback is no longer counted there.

> [!WARNING]
> If you compare H5Live numbers across this release, add the `/v2/moq/*` results to get the same total as before.

Recent API releases include MOQ traffic (2.31.5), the webhook API and Webcaster v6 support (2.32.0), the playback token revocation API (2.33.0), live captions and inactive ingest alerts (2.34.0), faster usage queries (2.35.0) and Webcaster v6 troubleshooting (2.35.1).

### Analytics dashboard 2.34.0 (latest)

- **Added:** a **MOQ** page below H5Live with playback counts and playtime per OS and browser, playing time, buffering ratio, loading count per country, player versions, latency, startup time, status and error codes, and stop reasons. Every widget supports zoom and CSV export.
- **Changed:** the H5Live page no longer includes MOQ playback.

Recent dashboard releases include Webcaster v6 support (2.30.0), the Guardian view and token revocation (2.31.0), live captions and inactive ingest alerts (2.32.0), and expired token revocation and buffering ratio (2.33.0).

See [Analytics dashboard tour](#/analytics/dashboard) and [Analytics API](#/api/analytics).

## nanoStream Dashboard

The nanoStream Dashboard is at version 5. Compared with v4, it has a redesigned home page with month-to-date usage (ingest, playout, total) and a usage trends chart, alerts in the top bar on every page, a tabbed stream view (Overview, Live Processing, Code Snippets), and a separate User Management tab in the organisation section. There are no breaking workflow changes. See [nanoStream Dashboard](#/tools/dashboard) and [Legacy & retired docs](#/help/legacy).

## Next steps

- [Migration & legacy versions (v4 → v5)](#/player/migration)
- [Webcaster API reference & v5 → v6 migration](#/webcaster/api)
- [Legacy & retired docs](#/help/legacy)
