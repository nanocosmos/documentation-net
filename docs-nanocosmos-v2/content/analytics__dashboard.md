---
id: analytics/dashboard
title: Analytics dashboard tour
description: A page-by-page tour of the nanoStream Analytics dashboard and the Analytics boards in the Builder Hub: filters, pages, widgets, drill-down and export.
updated: 2026-11-17
---

This tour walks through the two full analytics views: the **nanoStream Analytics dashboard** at [metrics.nanostream.cloud](https://metrics.nanostream.cloud), and the **Analytics boards in the Builder Hub**. For which view to use when, see the [nanoStream Analytics overview](#/analytics/overview). For what each number means, see [Metrics explained](#/analytics/metrics).

<!-- VERIFY: canonical dashboard host (metrics.nanostream.cloud vs analytics-dashboard.nanostream.cloud, see analytics/overview). -->

## nanoStream Analytics dashboard

Sign in with your nanoStream Dashboard account. You see the metrics of all streams of your organisation.

### Filters

The filters sit at the top of every page and carry over when you switch pages.

| Filter | What it does |
|---|---|
| Time range | Presets such as last 24 hours or last month, or a custom range. Times are UTC. |
| Country | One or more countries |
| Tag | Streams with the selected [stream tags](#/process/tags). Several tags combine with **AND**: only streams with *all* selected tags are shown. |
| Event | H5Live and MOQ playback only: the `eventId` you set in the player's metrics config |

> [!TIP]
> A tag filter that returns less than expected? Drop to a single tag. Two tags narrow the result to streams carrying both.

### Export and zoom

- **Get CSV** in a widget's header downloads its data as a CSV file.
- Widgets with a **zoom** tag open a breakdown when you click a bar: the top 10 results for the selected metric, switchable by data feature such as IP, stream name, city, country or referrer. Player metrics (buffering ratio, latency, playtime, ABR) can also be broken down by OS, player version and browser.

### Home

The overview of your traffic and viewers. The **Usage switch** toggles every chart between data traffic and playtime.

| Widget | Shows |
|---|---|
| Usage Playout/Ingest Overview | Total playout and ingest traffic in the selected range |
| Maximum concurrent H5Live viewers | Peak concurrent viewers per interval, as absolute value or delta to the previous interval |
| Month to Date | Last month's total, last month up to the same day and time, and this month so far: compare the last two for the trend |
| Usage Playout | Traffic per playback method: H5Live, MOQ, HLS, RTMP and H5Live Token (streams pulled from your own RTMP server) |
| Usage Ingest | Traffic per ingest method: RTMP and nanoStream Webcaster |
| Countries | Share of total traffic per country |

### Breakdown

Traffic per stream name, per client (referrer) and per IP. The **IP/Referrer Blocking** table lists every IP or referrer with its playout or ingest traffic, and lets you block one with the wrench icon.

> [!NOTE]
> A block applies to new connections and reconnects, and takes up to 6 minutes to take effect. A running playback is blocked at its next reconnect.

### World Map

Statistics per country, in **Country View** (top 50 countries for your filters) or **World Regions View** (seven world regions defined by the server structure, with a ranked comparison chart). The USA is split into regions that count separately. Click a country to open its breakdown.

| Category | Meaning |
|---|---|
| Playout/Ingests | How many streams were played and ingested |
| Buffering Play Ratio | Buffering time relative to playback time (player metrics) |
| Latency | Average playback latency (player metrics) |
| Playtime average | Average duration of a playback (player metrics) |
| Usage (received/sent) | Ingest and playout traffic in GB |
| ABR playtime, ABR viewer, ABR switches | Playtime, viewers and quality switches of ABR streams |

### ABR

Shown when you use [Adaptive Bitrate Streaming](#/process/abr). Profiles are named by video height (e.g. 270p, 480p, 1080p).

- **Playtime per ABR profile** and **Viewers per ABR profile** (viewers per profile, not concurrent).
- **Switches Success / Fail:** success rate of automatic quality switches.
- **Switches between ABR profiles:** ratio of up and down switches. Around 50 % / 50 % can indicate a ladder that fits your audience.

### MOQ

Metrics for playbacks over MOQ (Media over QUIC). These playbacks appear here, not on the H5Live page. Most widgets need player metrics.

Widgets: playback count and playtime per OS and per browser, average and median playing time, play buffering ratio, player loading count per country, used player versions, average and median latency, median startup time, status/error codes and stop reasons.

![nanoStream Analytics dashboard MOQ page with pie charts of MOQ playback count and playtime per OS and per browser](https://docs.nanocosmos.net/assets/images/analytics-moq-20caa3fa448ea7a71b45a872f3bb463f.png "The MOQ page: playbacks and playtime split by operating system and browser. Get CSV exports a widget, Zoom opens its breakdown.")

> [!NOTE]
> nanoStream Player versions before 5.0.11 report the playback path only once connected. Their first player loadings of a MOQ playback are counted on the H5Live page, so the MOQ page can show a few percent fewer loadings than occurred.

### H5Live

The same set of widgets for H5Live playbacks (since dashboard version 2.34.0 without MOQ): play count and playtime per OS and browser, reasons for stopping, play buffering ratio, player loading count, average and median buffer length (the main factor for latency), median play start time, status/error codes, played time, and used player versions. Links in the widget headers explain each stop reason and error code. See [Events & error codes](#/player/events-errors).

### Webcaster

For ingests from the [nanoStream Webcaster](#/ingest/webcaster), when Webcaster metrics are enabled: publish count per OS and browser, average and median video and audio bitrate, average and median ingest time, and used Webcaster versions. The zoom adds error/status codes and reasons for stopping.

> [!NOTE]
> The Webcaster may lower the video bitrate when the available bandwidth is too low for the configured bitrate.

### Guardian

Analyse who accesses your streams, and block or revoke in one place. See also [nanoStream Guardian](#/protect/guardian).

1. Set the time range (UTC) and filters: stream, tag, IP, JTI (token ID), referrer, country, provider (ISP) or user ID.
2. Choose whether the analysis is based on **IP** or **playback token**. Optionally include max concurrency (slower).
3. Click a row to open its breakdown: top providers, countries, referrers and browser agents, and the streams it accessed.
4. Block the IP, block a referrer, or revoke the playback token from the breakdown.

An expired playback token can still be revoked for 24 hours after its expiry, to end sessions still running on it. See [Token revocation & session control](#/protect/revocation).

### Live Captions

Usage of [AI Live Captions](#/exp/captions), measured as caption session uptime:

- **Uptime Usage:** uptime per period, stacked by ASR engine, with totals.
- **Source Language** and **Target Language:** share of uptime per language. Each target language counts separately.
- **Uptime Usage by Stream:** caption hours per stream, searchable and sortable.

A session counts once it has ended; running sessions are not included yet.

### Troubleshooting

Follow one viewer or one ingest in detail. Available to every customer; the playout part needs player metrics. Times are UTC, and below a 5-minute window the charts switch from aggregated to raw data points.

**Playouts**

1. Set **From** and **To**, and the granularity (30 seconds or 1 minute).
2. Enter the viewer's **IP address or user ID** (user IDs work when you pass `userId` in the player's metrics config).
3. Select a stream, then one of the five newest playouts in the range. Running playouts are included.
4. Read the metadata (player version, device, referrer, country, OS, browser, resolution) and the charts: **Bitrate**, **Latency**, **Buffering Totaltime Ratio** and **Events**.
5. Click **Synchronize ingest** (or the **End to End** tab) to see the matching ingest side by side.

A page reload counts as a new playout. **Copy URL to share** copies the current view to send to nanocosmos support.

**Ingests**

Enter a stream name or tag to list its publishes, with start, end, duration and whether it had drops. Running ingests show as **(ongoing)**. RTMP ingests show video and audio bitrate; WebRTC ingests add frame rate, average frame encode time and packet loss. The **Max Frame Delay** and **Stream Time Ratio** charts show ingest health. See [Metrics explained](#/analytics/metrics#ingest-health).

**Alerts**

Enter a stream name to find its alerts of the past four weeks, with a detail widget per alert type. See [Alerts, monitoring & email notifications](#/analytics/alerts).

## Analytics boards in the Builder Hub

In the [Builder Hub](https://builder.nanocosmos.net), **Build › Analytics › View analytics** embeds the full nanoStream Analytics dashboard when you're signed in, with your organisation's own numbers. Guests and accounts without traffic yet can open **Analytics with sample data**, the same boards filled with numbers from an invented account. Every number comes from the Analytics API v2. Who sees which, and how to open each, is on the [nanoStream Analytics overview](#/analytics/overview#where-to-look).

The board you're on is part of the hub's address, so a link opens the same board.

<!-- VERIFY: signed in, View analytics frames the nanoStream Analytics dashboard at analytics-dashboard.nanostream.cloud (tabs /my-board, /usage, /performance, /health, /audience, /custom-widget). Its board and control labels were taken from the sample page, which says it copies dashboard 0.3.3 word for word; check them against the dashboard itself. Older drafts described "My Page", "Custom query" and "API reference" tabs from the older hub boards. -->

### Boards

| Board | Answers |
|---|---|
| My Board | The metrics you pick yourself |
| Usage | How much data moved: bytes in and out, the streams behind them, bytes per month. Volumes, not billing. |
| Performance | How playback felt: latency, startup time, buffering, watch time, per country, per stream and ABR |
| Audience | Who watched and from where: peak concurrent viewers, countries, browser and OS, referrers, caption languages |
| Health | What needs attention: current ingest alerts and advices, playback start success, start errors, stop reasons, player error codes |

The sample adds **Troubleshooting** and **Guardian** boards. Click **New Tab** to make a board of your own; in the sample, boards and tabs are saved in your browser.

### Filters

The **Filters** bar applies to every panel that accepts them, and is shared by all boards.

- **Time range:** Last 24h, Last 7 days, Last 30 days, Last month, or a custom From/To in UTC.
- **Interval:** minute, hour, day, week, month or year.
- **Streams**, **Tags**, **Countries**, **Events:** only the filters the board's panels accept are shown.

On the right: **Add a widget**, **Auto-refresh** (30s, 1m, 5m or off), **Refresh**, and **Reset board**.

### Panels

| Control | What it does |
|---|---|
| ⋮⋮ | Drag to move the panel |
| Chart / Table / Map | Switch the view |
| CSV | Download the data with the API's raw values and units |
| Board | Pin the panel to its own time range |
| ? | What the metric means, and the API route behind it |

Click any point, bar, slice or country to **drill down**: the same request per stream, and the raw API record. Map panels support zoom and a table view.

### Add metrics

Add metrics to a board with **Add a metric…**, or build your own with **Custom widget** at the end of that list. To pull the same numbers into your own systems, use the [Analytics API](#/api/analytics).

<!-- VERIFY: the Filters and Panels sections above describe the older hub boards; check their labels against the embedded dashboard and the sample page. -->

## Next steps

- [Metrics explained](#/analytics/metrics)
- [Alerts, monitoring & email notifications](#/analytics/alerts)
- [Analytics API](#/api/analytics)
- [nanoStream Guardian](#/protect/guardian)

> [!TIP]
> **Try it in the Builder Hub:** open **Analytics with sample data** to explore the boards, then sign in and open **View analytics** to see your own streams. [Start for Free](https://builder.nanocosmos.net)
