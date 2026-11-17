---
id: analytics/metrics
title: Metrics explained
description: What each nanoStream Analytics metric means, where it comes from, and the pitfalls that make a number look wrong when it isn't.
updated: 2026-11-17
---

This page defines the metrics you see in nanoStream Analytics, in the dashboards and in the Analytics API. Read the [How to read the numbers](#/analytics/metrics#how-to-read-the-numbers) section before you compare figures or report them: most "wrong" numbers come from timing, filters or units.

## Server-side and player-side metrics

| Kind | Metrics | Needs |
|---|---|---|
| Server side | Usage (bytes), playback starts and start errors, concurrent viewers, playouts and ingests per country, ingest health, alerts | Nothing. Counted for every stream. |
| Player side | Playtime, latency, startup time, buffering ratio, stop reasons, player error codes, browser and OS | The player must send metrics |
| Webcaster | Publish counts, encoder bitrates, ingest time | Webcaster metrics enabled |

### Player metrics

Player-side metrics only exist for players configured to send them. A player without metrics plays perfectly but leaves these metrics empty. Add a `metrics` block to the nanoStream Player config:

```js
var config = {
  source: { /* ... */ },
  playback: { /* ... */ },
  metrics: {
    accountId: "YOUR-METRICS-ACCOUNT-ID",
    accountKey: "YOUR-METRICS-ACCOUNT-KEY",
    userId: "viewer1",      // optional, per viewer: enables troubleshooting by user ID
    eventId: "event1",      // optional, per event: enables the Event filter
    statsInterval: 10,      // optional, statistics interval in seconds
    customField1: "info"    // optional
  }
};
```

`accountId` and `accountKey` are a different credential from your dashboard login. They are not shown in any settings page: request them from nanocosmos support or sales if you don't have them yet. See [Player configuration reference](#/player/config).

<!-- VERIFY: optional `serverDomain` (white-label metrics domain, default glog1.nanocosmos.de, since 4.31.0) exists in the old Player Metrics page; left out here as niche. The old sample was also missing a comma after customField1 (fixed). -->

Player metrics start on the day the player was instrumented. Before comparing months, check the daily playtime for zero days: a jump can be nothing but instrumentation coverage.

## Viewers and playback

| Metric | Definition | Unit |
|---|---|---|
| Concurrent viewers | Players connected to your streams at the same time. Dashboards show the maximum per interval. | count |
| Peak viewers | The highest concurrent viewer count in a period (Builder Hub Home: last 24 hours) | count |
| Playback starts / plays | Attempts to start playback, counted on the server | count |
| Playback start success ratio | Share of playback starts that succeeded | % |
| Playback start errors | Failed starts, by error code and message, per stream, country, tag or other breakdown | count |
| Player loading count | Player initialisations: clients that attempt to play a stream, per country | count |
| Views by browser / OS | Playbacks per browser or operating system | count, % |

> [!NOTE]
> A paused player keeps its connection and still counts as a viewer. Only a disconnect (`destroy()`, closing the tab, a dropped connection) ends a session.

Common start error: **2001** ("The requested stream can not be found") means players request a stream that isn't live, usually a page linking to an ended or renamed stream. Offer only streams that are live.

## Viewer experience

| Metric | Definition | Unit |
|---|---|---|
| Playtime | How long viewers watch. Reported as total, average and median per playback. | seconds (dashboards show hours) |
| Latency | Delay from ingest to playback at the viewer, as average and median. On H5Live it follows the player's buffer length. | seconds |
| Startup time | Time from starting playback until the first frame is rendered, usually as median | seconds |
| Buffering ratio (play buffering ratio) | Buffering time relative to playback time. 0 % means no buffering, 100 % means no playback was possible. | % |
| Stop reasons | Why playback paused or stopped, by reason | count |
| Player error codes | Status and error codes during playback | count |

> [!IMPORTANT]
> What the API calls **stop reasons** are the player's *pause reasons*, not stream-ending events. A frequent one is `interactionrequired`: the browser blocked autoplay with sound until the viewer interacts. Muted autoplay (`playback.automute`) fixes it. See [Events & error codes](#/player/events-errors).

Higher buffering ratios are expected in regions with many mobile and unstable connections.

### Quality ratings in the Builder Hub

Three Builder Hub panels rate the median of the range on screen:

<!-- VERIFY: rating labels copied from the Builder Hub "Boards & Custom Query" docs. They are measurement bands, not latency promises; check with the brief owner that quoting "under 500 ms" here is acceptable given the "no <500ms claims" rule, or move to play/latency. -->

| Panel | Ratings |
|---|---|
| Latency | Sub-second latency (under 500 ms) · Ultra-low latency (up to 1 s) · Low latency (up to 2 s) |
| Startup time | Instant start (under 1 s) · Slow start (from 2 s) · Viewers give up here (from 4 s) |
| Buffering ratio | Smooth playback (under 0.5 %) · Viewers see stalls (from 1 %) · Heavy buffering (from 3 %) |

Latency depends on the player's latency mode: a player on the default mode sits higher than one on an adaptive mode. See [Latency & latency control modes](#/play/latency).

## Usage

| Metric | Definition | Unit |
|---|---|---|
| Ingest bytes | Data sent to the platform by your encoders | bytes (dashboards show GB) |
| Playout bytes | Data delivered to viewers | bytes (dashboards show GB) |
| Usage by stream, referrer, IP, token | Top lists of playout or ingest bytes | bytes |
| Usage by country | Traffic per country on the world map | bytes |
| Usage by protocol | Playout traffic per method: H5Live, MOQ, HLS, RTMP, H5Live Token; ingest per method: RTMP, Webcaster | bytes |

Usage shows delivered volume, not invoice amounts. For what your package includes, see [nanocosmos pricing](https://www.nanocosmos.net/pricing/).

## Ingest health

| Metric | Definition |
|---|---|
| Video / audio bitrate | Bitrate of the ingested stream, in kbit/s. A drop or a swing of more than half the average points to network or encoder problems. |
| Stream time ratio (STR) | Stream time relative to real time in a 15-second window. Ideal is a steady 1; small fluctuations are normal. Large deviations point to limited bandwidth or high CPU load, and raise latency for viewers. |
| Max frame delay | Highest frame buffering delay measured at the ingest server, in ms. Rough reference: under 500 ms good, 500–1200 ms may indicate issues, above 1200 ms critical; aim for under 200 ms. |
| SRT metrics | Bitrate, round-trip time, lost and dropped packets per sample, for the last completed minute |
| Latest RTMP metrics | The newest values of one RTMP stream, from about the last minute |
| WebRTC ingest | Frame rate, average frame encode time (long times mean high encoder load) and packet loss detections |

The STR in the first 30 seconds of a stream often rises as the ingest settles. That is expected and doesn't raise an alert.

## ABR

| Metric | Definition |
|---|---|
| Playtime per profile | Playtime per ABR rendition, named by video height (e.g. 480p) |
| Viewers per profile | Viewers per rendition (not concurrent) |
| ABR switches | Quality switches up and down, with success rate |

## AI Live Captions

| Metric | Definition | Unit |
|---|---|---|
| Uptime | Duration of caption sessions, from start to end, per ASR engine | seconds (dashboards show hours) |
| Source / target language | Uptime per spoken or translated language. Each target language counts on its own. | seconds |
| Uptime by stream | Caption hours per stream | seconds |

## How to read the numbers

### Timing

- **Usage is booked when a session ends.** Bytes and playtime are logged when a stream or playout stops or restarts, and attributed to that moment. A stream live for six hours shows nothing until it stops, then lands in one bucket. Sum a usage series over a range; never read a bucket as throughput. "Today so far" keeps rising afterwards.
- **The same applies to session aggregates** such as playtime per country and buffering ratio. For a real-time "who is watching" check, use concurrent viewers or playouts per country, which count connections as they happen.
- **Concurrent viewers arrive about 3 minutes late, backdated.** The last few minutes look empty and fill in later. A recent zero is "not yet", not a measurement.
- **All times are UTC.** Convert local times first. Ranges are rounded to the minute.

### Filters

| Filter | Combines as |
|---|---|
| Streams | OR: any of the streams |
| Countries | OR |
| Events | OR |
| Tags | **AND**: only streams with all the tags |

- No `streams` filter means all streams of your organisation.
- The `streams` filter takes stream **names** (`XXXXX-YYYYY`). A stream group ID (UUID) is ignored, and you get organisation-wide data. Resolve the group to its stream names first.
- Some routes ignore some filters. A filtered answer that looks too big may not be filtered.

### Empty and approximate results

- **An empty player metric** can mean no viewers, or a player without metrics. Cross-check with server-side metrics such as ingest or playback starts.
- **Top lists are capped at 1,000 entries and approximate**, more so over long ranges. Good for ranking; for exact figures, query explicit streams or a shorter range. A stream missing from a top list is not proof of no traffic.
- **The world map total is a few percent lower** than the usage total, because traffic without a resolvable country isn't on the map. Quote totals from the usage series and shares from the map.
- **"Top country" depends on the measure**: playouts (many short sessions), watch time (long sessions) and traffic rank countries differently. Name the measure next to a share.

### Units

The API returns base units: bytes and seconds. The dashboards convert them to GB and hours. Convert before you put an API figure next to a dashboard figure, and state the unit when you report a number.

> [!TIP]
> **Try it in the Builder Hub:** see these metrics on **Analytics with sample data**, or on your own streams with **View analytics**. See the [Builder Hub guide](#/hub/analytics). [Start for Free](https://builder.nanocosmos.net)

## Next steps

- [Analytics dashboard tour](#/analytics/dashboard)
- [Alerts, monitoring & email notifications](#/analytics/alerts)
- [Analytics API](#/api/analytics): query semantics, limits and status codes
- [Player configuration reference](#/player/config)
