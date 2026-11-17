---
id: play/delivery
title: Global delivery & nanoStream CDN
description: How nanocosmos routes viewers to the nearest region, how failover works, and which domains and ports to allow in firewalls and corporate networks.
updated: 2026-11-17
---

nanocosmos delivers your streams through a global, geo-load-balanced content delivery network. Viewers and encoders connect to standard hostnames, and DNS sends each of them to the best available region. There is nothing to configure for worldwide delivery.

## How routing works

- **Geo-load-balanced DNS.** The standard hostnames (for example `bintu-play.nanocosmos.de` for playback and `bintu-stream.nanocosmos.de` for RTMP ingest) resolve differently depending on the client's location and server availability. This is by design.
- **Automatic failover.** The infrastructure is globally distributed with built-in redundancy and automatic failover for 24/7 operation. If a server or region becomes unavailable, new connections are routed elsewhere, and the nanoStream Player reconnects.
- **No region selection needed.** You don't pick a region for your viewers. The automatic routing is the right choice for production traffic everywhere.

<!-- VERIFY: no current public source lists the delivery regions or the exact failover behaviour (DNS failover vs. player reconnect). Add a region list and failover detail if product can confirm. -->

> [!NOTE]
> Because DNS answers differ by location and change with infrastructure, nanocosmos doesn't offer a static IP list or a static, non-geo-balanced hostname. Allowlist by domain name instead (see below).

## Allow nanocosmos in firewalls and corporate networks

If viewers or encoders sit behind a firewall, proxy or strict router policy, allow the nanocosmos domains, not IP addresses. IPs change when servers are replaced or regions are added, so an IP allowlist breaks without warning.

### Option A: wildcards

Allow both:

- `*.nanocosmos.de`
- `*.nanostream.cloud`

The second wildcard covers the nanoStream Dashboard, the token service and nanoStream Analytics, which don't live under `nanocosmos.de`.

### Option B: individual services

| Service | Domain | Port / protocol |
|---|---|---|
| nanoStream REST API (bintu API) | `bintu.nanocosmos.de` | 443 TCP (HTTPS) |
| H5Live / MOQ playback | `bintu-play.nanocosmos.de`, `bintu-h5live.nanocosmos.de`, `bintu-splay.nanocosmos.de` | 443 TCP (HTTPS, WSS) |
| H5Live playback, token-protected | `bintu-h5live-secure.nanocosmos.de` | 443 TCP (HTTPS, WSS) |
| MOQ (QUIC / WebTransport) | Playback domains above | 443 UDP <!-- VERIFY: inferred from MOQ running over QUIC/HTTP3 via the https://...:443 webtransport URL; no source lists UDP 443 explicitly --> |
| RTMP playback | `bintu-play.nanocosmos.de` | 1935 or 80 TCP; 1937 TCP for RTMPS |
| RTMP ingest (no transcoding) | `bintu-stream.nanocosmos.de` | 1935 or 80 TCP; 1937 TCP for RTMPS |
| RTMP ingest (with transcoding) | `bintu-vtrans.nanocosmos.de` | 1935 or 80 TCP; 1937 TCP for RTMPS |
| SRT ingest | `bintu-srt.nanocosmos.de` | 5000 UDP |
| WebRTC ingest | `bintu-webrtc.nanocosmos.de` | 443 TCP |
| WebRTC ingest (TURN) | `turn.nanocosmos.de` | UDP |
| nanoStream Dashboard | `dashboard.nanostream.cloud` | 443 TCP (HTTPS) |
| Token service (playback tokens) | `token.nanostream.cloud` | 443 TCP (HTTPS) |
| nanoStream Guardian API | `guardian.nanostream.cloud` | 443 TCP (HTTPS) |
| nanoStream Analytics (web) | `metrics.nanostream.cloud` | HTTPS <!-- VERIFY: support reference lists "80 (TCP/HTTPS)" for both Analytics hosts, which is contradictory; 443 likely --> |
| Analytics API | `metrics-api.nanostream.cloud` | HTTPS |
| Player script and demo pages | `demo.nanocosmos.de` | 443 TCP (HTTPS) |

If you only use some services (for example RTMP ingest without playback), allow just those rows.

> [!TIP]
> If MOQ is blocked by a firewall, the player's connection probe fails and playback falls back to H5Live over WebSocket. Viewers still see the stream, without MOQ's advantages. See [Playback technologies](#/play/technologies#how-the-player-chooses).

## Custom and non-default domains

The player uses the standard geo-load-balanced domains by default. If support has assigned your organisation alternative domains, for example because the standard domains are blocked in a market, point the player at them through configuration. Your stream names, tokens and everything else stay the same.

| Setting | Since | Value |
|---|---|---|
| `source.general.baseDomain` | 5.1.0 | A root domain such as `example.com` (not a URL, not an FQDN). The player derives the other three values from it. |
| `source.general.serverDomain` | 4.16.0 | FQDN of the streaming server, e.g. `play.example.com`. Overrides all streaming server domains. |
| `source.group.apiurl` | 4.18.0 | URL of the nanoStream REST API for group sources. |
| `metrics.serverDomain` | 4.31.0 | FQDN of the player metrics endpoint. |

With `baseDomain: 'example.com'`, the player uses:

```text
config.source.general.serverDomain: 'play.example.com'
config.metrics.serverDomain:        'telemetry.example.com'
config.source.group.apiurl:         'https://api.example.com'
```

```js
var config = {
    source: {
        general: { baseDomain: 'example.com' },
        group: { id: '<STREAM_GROUP_ID>' }
    }
};
```

`nanocosmos.de` as `baseDomain` gives the standard defaults. Don't combine `baseDomain` with the lower-level settings; if you do, the lower-level setting wins for that value.

> [!IMPORTANT]
> Alternative domains are assigned per customer by support and can change over time. Don't copy domain names from other setups. Ask [support](#/help/support) for your current assignment.

### Pinning a region

`source.general.serverDomain` also accepts a regional server domain (for example `bintu-play-eu.nanocosmos.de`). Use this only for diagnostics, such as comparing connectivity between regions, and only when support asks you to. For production, keep the automatic geo-load-balancing.

## Regional access problems

If viewers in one market can't reach your streams, collect the affected country or region, the platform (web, app), and whether the reports are measured or from viewers. Then [contact support](#/help/support). Support decides whether it's a routing issue or a case for alternative domains.

For restricting playback to certain countries, IPs or websites, see [nanoStream Guardian](#/protect/guardian).

## Next steps

- [Playback technologies & browser support](#/play/technologies)
- [Ingest overview](#/ingest/overview)
- [nanoStream Guardian](#/protect/guardian)
- [Get support](#/help/support)
