---
id: analytics/overview
title: nanoStream Analytics overview
description: What nanoStream Analytics measures, the three places you can see it, the Analytics API, and which one to use for which question.
updated: 2026-11-17
---

nanoStream Analytics shows how your live streams perform, from the encoder to every viewer: traffic, viewers, latency, startup time, buffering, errors, ingest health and alerts. You see the same data in three places and can query it with the Analytics API.

## What it measures

| Area | Examples | Collected |
|---|---|---|
| Usage | Ingest and playout traffic, per stream, country, referrer, IP | Server side |
| Viewers | Concurrent viewers, playback starts, start success and errors | Server side |
| Viewer experience | Playtime, latency, startup time, buffering ratio, stop reasons, player error codes, browser and OS | From the player (player metrics) |
| Ingest health | Video and audio bitrate, stream time ratio, max frame delay, SRT and RTMP metrics | Server side |
| Alerts | Ingest alerts and advices | Server side |
| Other services | ABR switches, nanoStream Webcaster ingests, AI Live Captions usage, Guardian | Per service |

Server-side metrics work for every stream. Player-side metrics need the player to send metrics. See [Metrics explained](#/analytics/metrics).

::video[Introduction to nanoStream Analytics](https://www.youtube.com/watch?v=vvxU_9qJD4I)

## Where to look

You see the data in three views (the Analytics boards in the Builder Hub, the usage page of the nanoStream Dashboard, and the nanoStream Analytics dashboard) and can query it with the Analytics API. Everything in the views comes from the Analytics API v2.

<!-- VERIFY: dashboard host. The docs use metrics.nanostream.cloud; the Builder Hub links "Open nanoStream Analytics" to analytics-dashboard.nanostream.cloud; the support reference names metrics.nanocosmos.cloud for alert email settings. Both nanostream.cloud hosts answer (titles "nanoStream Cloud Analytics" and "nanoStream Analytics"). Confirm the canonical host. -->

:::tabs
@tab Builder Hub
**Best for:** the full nanoStream Analytics dashboard embedded, on boards you arrange, or a look around with sample data before you have traffic.

**Who can use it:**

| You are | View analytics | Analytics with sample data |
|---|---|---|
| Guest | A choice: **Sign in**, or **Open the sample** | Yes, under **Demos › Analytics** |
| Free account | Your organisation's own numbers | Yes, under **Demos › Analytics** |
| Existing customer | Your organisation's own numbers | From **No data yet? Explore Analytics with sample data** while you have no streams |

**Open your own analytics**

1. Sign in at [builder.nanocosmos.net](https://builder.nanocosmos.net) and choose **Build › Analytics › View analytics**. The heading carries the tag **Your organisation's data**.
2. The nanoStream Analytics dashboard opens inside the hub, already signed in with your hub session.
3. Pick a board: **My Board**, **Usage**, **Performance**, **Audience** or **Health**.
4. Set the **Filters** (time range, interval, and the streams, tags or countries you care about) and add metrics with **Add a metric…** or **Custom widget**. The [Analytics dashboard tour](#/analytics/dashboard#analytics-boards-in-the-builder-hub) explains every board, filter and panel.

**Explore Analytics with sample data**

1. Choose **Demos › Analytics › Analytics with sample data**. As a guest you can also click **Open the sample** on View analytics.
2. A bar reads **This is not your data.** Every number is invented for this demo.
3. Browse the boards: **My Board**, **Usage**, **Performance**, **Audience** and **Health**, plus **Troubleshooting** and **Guardian**.
4. Change the filters, add metrics, switch a panel between chart and table, or download it as CSV.
5. Click **New Tab** to make a board of your own. Boards and tabs are saved in your browser.

When you want your own numbers, click **Open your own analytics** (signed in) or **Sign in to see yours** (guest).

**Home** also shows four key numbers from the same API: **Traffic this month**, **Peak viewers**, **Playback start success** and **Latency**. See the [Builder Hub overview](#/tools/builder-hub).

| Message or problem | What to do |
|---|---|
| *Your Analytics dashboard didn't load* | Click **Try again**, or **Open nanoStream Analytics ↗** to open it in a new tab. |
| A Home tile reads *Not on your plan* | Your account doesn't include Analytics. Contact support. |

@tab Dashboard
**Best for:** a quick look at this month's traffic and viewers next to your stream setup (nanoStream Dashboard), or deep analysis (nanoStream Analytics dashboard).

**Dashboard usage page.** In the [nanoStream Dashboard](https://dashboard.nanostream.cloud), open **Analytics**. It shows:

- **Usage Breakdown (Month-to-Date):** total, playout and ingest traffic of the current month compared with the same days of the previous month, with a trend chip and an overview table for reports.
- **Maximum Concurrent H5Live Viewer:** peak viewers over the last hour, day or week.
- **Byte Usage (Ingest / Playout):** ingest and playout traffic over the last hour, day or week.

The Dashboard also lists your current [alerts and advices](#/analytics/alerts) under **Alerts**.

**nanoStream Analytics dashboard.** The full analytics web app at [metrics.nanostream.cloud](https://metrics.nanostream.cloud). Sign in with your nanoStream Dashboard account. It has pages for Home, Breakdown, World Map, ABR, MOQ, H5Live, Webcaster, Guardian, Live Captions and Troubleshooting, with filters for country, tag, time range and event. Use it for the world map, H5Live and MOQ player metrics, ABR, Webcaster, Guardian, AI Live Captions, and troubleshooting a single viewer or ingest. See the [Analytics dashboard tour](#/analytics/dashboard).

@tab API
**Best for:** pulling metrics into your own dashboards, reports or monitoring.

The Analytics API v2 is at `https://metrics-api.nanostream.cloud`. It authenticates with your Analytics account (the same login as the nanoStream Dashboard) or an access token, and is read-only for metrics. You can create an access token for the Analytics API in the Builder Hub under **Manage tokens**; see [Playback tokens](#/protect/tokens). The full reference is in [Analytics API](#/api/analytics).
:::

If a view is empty, there was no traffic in the time range: widen the range, or check the stream filter. If the last minutes look low, wait and refresh: viewer numbers arrive a few minutes after they happen.

## Which view should I use?

| Question | Go to |
|---|---|
| How much traffic did we use this month? | Dashboard usage page, or Builder Hub **Usage** board |
| How many people are watching right now? | Builder Hub **Audience** board or Analytics dashboard **Home** (viewer counts arrive about 3 minutes late) |
| Why did a viewer have problems? | Analytics dashboard **Troubleshooting**, search by IP or user ID |
| Is an encoder sending a healthy stream? | Analytics dashboard **Troubleshooting › Ingests**, or Builder Hub **Health** board |
| Where are my viewers, and how is quality per country? | Analytics dashboard **World Map** |
| Are ABR qualities used well? | Analytics dashboard **ABR** |
| Who is abusing my stream, and how do I block them? | Analytics dashboard **Guardian** and **Breakdown** |
| How many hours of captions did we use? | Analytics dashboard **Live Captions** |
| I want these numbers in my own system | [Analytics API](#/api/analytics) |
| I want to be told when something breaks | [Alerts, monitoring & email notifications](#/analytics/alerts) |

## Access and plans

- Every account can sign in to nanoStream Analytics, and the Troubleshooting page is available to every customer.
- Player-side metrics (playtime, latency, startup time, buffering, error codes) need the player to send metrics with your metrics account. See [Metrics explained](#/analytics/metrics#player-metrics).
- Some metric widgets and API routes depend on your plan. On lower plans the API answers `403` with error code `E5002`; the dashboard hides or locks the widget. A free account includes nanoStream Analytics; for package details see [nanocosmos pricing](https://www.nanocosmos.net/pricing/).

<!-- VERIFY: the old Analytics dashboard page says advanced widgets (e.g. "Buffering Play Ratio", "Average and median of played time") need the level "premium". Confirm current plan gating and its name. -->

## Next steps

- [Analytics dashboard tour](#/analytics/dashboard)
- [Metrics explained](#/analytics/metrics)
- [Alerts, monitoring & email notifications](#/analytics/alerts)
- [Analytics API](#/api/analytics)

> [!TIP]
> **Try it in the Builder Hub:** open **View analytics** to see your own numbers, or **Analytics with sample data** to look around first. [Start for Free](https://builder.nanocosmos.net)
