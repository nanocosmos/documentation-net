---
id: help/legacy
title: Legacy & retired docs
description: Which older nanocosmos versions, products and names are legacy, what their status is, and where the current equivalent is documented.
updated: 2026-11-17
---

The old documentation covered four generations of the platform side by side. This page lists the versions and products that are now legacy, their status, and where to find the current equivalent. If you arrived from an old link, [What changed in the docs](#/help/docs-changes) maps every old URL to its new page.

## Status at a glance

| Legacy item | Status | Current equivalent |
|---|---|---|
| nanoStream Dashboard v2 ("cloud frontend") | Retired docs | [nanoStream Dashboard](#/tools/dashboard) (v5) |
| nanoStream Dashboard v3 and v4 | Retired docs; replaced by v5 | [nanoStream Dashboard](#/tools/dashboard) (v5) |
| nanoStream Player v4 (4.x) | Legacy, maintenance releases only (latest 4.31.2) | nanoStream Player v5 — see [Migration (v4 → v5)](#/player/migration) |
| nanoStream Webcaster v5 | Deprecated | Webcaster v6 — see [v5 → v6 migration](#/webcaster/api) |
| Live Recording and VOD (record via `/rec` ingest path) | Deprecated feature | Recording in [Live Processing](#/process/live-processing), or [On-Demand Recording](#/exp/recording) |
| Analytics API on `metrics.nanocosmos.de` | Deprecated, still active | `metrics-api.nanostream.cloud` — see [Analytics API](#/api/analytics) |
| nanoStream SDKs and apps (native encoder SDKs, ActiveX/DirectShow, Flash) | No longer documented | The managed platform: [Ingest overview](#/ingest/overview) and [nanoStream Player](#/player/overview) |
| WebRTC.live | Old name | [nanoStream Webcaster](#/webcaster/overview) |
| nanoStream Control, nanoControl, nanoMeet, nanoLive | Discontinued; not documented | No direct successor in these docs. [Contact support](#/help/support) if you still use one |

> [!NOTE]
> No end-of-life dates have been set yet for the nanoStream Player v4, the Webcaster v5 or the deprecated Analytics API host. This page will list them once they're announced.

<!-- VERIFY: end-of-life dates for Player v4, Webcaster v5, metrics.nanocosmos.de and the old Dashboard v2 host (bintu-cloud-frontend.nanocosmos.de) — none are set in the sources. Also confirm whether Dashboard v2 is still reachable at all. -->

## nanoStream Dashboard v2, v3 and v4

The old docs had three sets for the Dashboard: v2 (`/docs/cloud-frontend/*`, the "cloud frontend"), v3 and v4 (`/docs/cloud-frontend-v3/*`) and v5 (`/docs/dashboard/*`). Only v5 is current, at https://dashboard.nanostream.cloud.

v5 kept the v4 workflows, so nothing you set up there needs to change. The main differences you'll notice:

- **Home:** stream status boxes span the full width, and month-to-date usage for ingest, playout and total sits above a usage trends chart.
- **Alerts:** an alert icon in the top bar is available on every page, instead of alerts embedded in the home page.
- **Stream view:** tabs for **Overview**, **Live Processing** and **Code Snippets** instead of one long page.
- **Organisation:** **Overview** and **User Management** are separate tabs.

Where to go now: [nanoStream Dashboard](#/tools/dashboard), [Organisation, users & roles](#/tools/users-roles), [Live Processing](#/process/live-processing).

## nanoStream Player v4

nanoStream Player 5.0.0 was a breaking release. It added MOQ (Media over QUIC) playback, changed several defaults, simplified the configuration, and removed the Flash fallback, the native-HLS fallback for iOS 9 and earlier, and older scaling modes. v4 still gets maintenance fixes (4.31.2 is the latest), but new features land in v5 only.

If you still run v4:

1. Read [Migration & legacy versions (v4 → v5)](#/player/migration).
2. Check your configuration against the [Player configuration reference](#/player/config). Deprecated v4 source formats (`source.h5live`, `source.bintu`, `source.hls`) were already replaced by `source.entries` in later v4 releases.
3. Test on your target browsers. See [Supported browsers & devices](#/player/browsers).

The v4 API reference stays available for existing integrations while v4 is maintained. <!-- VERIFY: decide whether the v4 API reference (/docs/nanoplayer/nanoplayer_api_v4) is kept as an archive page or only reachable through player/migration. -->

## nanoStream Webcaster v5

Webcaster v6 launched in 2023 with a new client API, and its first public release was 6.0.2 (2023-12-04). v6 added automatic reconnection in 6.1.0. The v5 documentation (`/docs/webrtc-v5/*`) is deprecated.

Move to v6 with [Webcaster API reference & v5 → v6 migration](#/webcaster/api), then follow [nanoStream Webcaster: getting started](#/webcaster/overview).

## Deprecated features

### Live Recording and VOD

The old "Live Recording and VOD" feature recorded a stream when the encoder published to the `/rec` ingest path instead of `/live`. It's replaced by recording in [Live Processing](#/process/live-processing), which you switch on per stream. To start and stop recordings yourself while live, use [On-Demand Recording](#/exp/recording).

<!-- VERIFY: the support skill says `/rec` is still accepted as an RTMP ingest path on bintu-stream and bintu-vtrans. Confirm whether `/rec` still triggers recording or is just an alias, and state it here. -->

### Old Analytics API host

The Analytics API moved from `metrics.nanocosmos.de` (paths `/api/v2/...`) to `metrics-api.nanostream.cloud` (paths `/v2/...`). The old host still answers, but new integrations should use the new one. See [Analytics API](#/api/analytics).

### SDK-era products

Before the managed platform, nanocosmos sold encoder SDKs and apps for desktop and mobile, browser plugins and Flash-based playback. These are no longer covered in the docs. Today you send a stream from any standard encoder, the browser-based Webcaster or a WHIP client, and play it with the nanoStream Player. If you depend on an SDK-era product, [contact support](#/help/support).

## Renamed products and terms

| Old name | Current name |
|---|---|
| nanoStream Cloud, nanoStream Platform, bintu.live | nanocosmos platform |
| Cloud Dashboard, nanoStream Cloud Dashboard, cloud frontend | nanoStream Dashboard |
| H5Live Player, nanoPlayer | nanoStream Player (H5Live remains the name of the playback technology) |
| WebRTC.live, WebRTC client | nanoStream Webcaster |
| nanoMetrics, Analytics Dashboard (as product name) | nanoStream Analytics |
| bintu API | nanoStream REST API (hostnames and headers keep the `bintu` name) |
| Live Captions | AI Live Captions |
| Chroma Key tool | nanoStudio Chroma |
| Builders Hub, Test Hub | Builder Hub |
| Session Recording | On-Demand Recording |

The full list, with every old URL and its new page, is in [What changed in the docs](#/help/docs-changes).

## Next steps

- [What changed in the docs](#/help/docs-changes)
- [Release notes](#/help/releases)
- [Migration & legacy versions (v4 → v5)](#/player/migration)
- [Webcaster API reference & v5 → v6 migration](#/webcaster/api)
