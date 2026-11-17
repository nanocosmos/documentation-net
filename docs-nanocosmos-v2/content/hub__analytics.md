---
id: hub/analytics
title: nanoStream Analytics in the Builder Hub
description: Open your own nanoStream Analytics boards with View analytics, or explore every board first with Analytics with sample data, no account needed.
updated: 2026-11-17
---

**View analytics** opens nanoStream Analytics inside the Builder Hub: viewers, usage, latency and quality of your own streams, on boards you arrange. **Analytics with sample data** shows the same boards filled with numbers from an invented account, so you can look around before you have traffic of your own. Every number comes from the Analytics API v2.

## Who can use it

| You are | View analytics | Analytics with sample data |
|---|---|---|
| Guest | A choice: **Sign in**, or **Open the sample** | Yes, under **Demos › Analytics** |
| Free account | Your organisation's own numbers | Yes, under **Demos › Analytics** |
| Existing customer | Your organisation's own numbers | From **No data yet? Explore Analytics with sample data** while you have no streams |

**Home** also shows four key numbers from the same API: **Traffic this month**, **Peak viewers**, **Playback start success** and **Latency**. See the [Builder Hub overview](#/tools/builder-hub).

## Open your own analytics

1. Sign in at [builder.nanocosmos.net](https://builder.nanocosmos.net) and choose **Build › Analytics › View analytics**. The heading carries the tag **Your organisation's data**.
2. The nanoStream Analytics dashboard opens inside the hub, already signed in with your hub session.
3. Pick a board: **My Board**, **Usage**, **Performance**, **Audience** or **Health**.
4. Set the **Filters**: a time range, interval, and the streams, tags or countries you care about. They apply to every panel on the board.
5. Add metrics with **Add a metric…**, or build one yourself with **Custom widget** at the end of that list.

The board you're on is part of the hub's address, so a link opens the same board.

<!-- VERIFY: signed in, View analytics frames the nanoStream Analytics dashboard at analytics-dashboard.nanostream.cloud (tabs /my-board, /usage, /performance, /health, /audience, /custom-widget). Its board and control labels were taken from the sample page, which says it copies dashboard 0.3.3 word for word; check them against the dashboard itself. analytics/dashboard still describes "My Page", "Custom query" and "API reference" tabs from the older hub boards. -->

## Explore Analytics with sample data

1. Choose **Demos › Analytics › Analytics with sample data**. As a guest you can also click **Open the sample** on View analytics.
2. A bar reads **This is not your data.** Every number is invented for this demo.
3. Browse the boards: **My Board**, **Usage**, **Performance**, **Audience** and **Health**, plus **Troubleshooting** and **Guardian**.
4. Change the filters, add metrics, switch a panel between chart and table, or download it as CSV.
5. Click **New Tab** to make a board of your own. Boards and tabs are saved in your browser.

When you want your own numbers, click **Open your own analytics** (signed in) or **Sign in to see yours** (guest).

## What each board answers

| Board | Answers |
|---|---|
| My Board | The metrics you pick yourself |
| Usage | How much data moved: bytes in and out, the streams behind them, bytes per month. Volumes, not billing. |
| Performance | How playback felt: latency, startup time, buffering, watch time, per country, per stream and ABR |
| Audience | Who watched and from where: peak concurrent viewers, countries, browser and OS, referrers, caption languages |
| Health | What needs attention: current ingest alerts and advices, playback start success, start errors, stop reasons, player error codes |

## What can go wrong

| Message or problem | What to do |
|---|---|
| *Your Analytics dashboard didn't load* | Click **Try again**, or **Open nanoStream Analytics ↗** to open it in a new tab. |
| A board is empty | No traffic in the time range. Widen the range, or check the stream filter. |
| The last minutes look low | Viewer numbers arrive a few minutes after they happen. Wait and refresh. |
| A Home tile reads *Not on your plan* | Your account doesn't include Analytics. Contact support. |

> [!NOTE]
> **Detailed documentation:** [nanoStream Analytics overview](#/analytics/overview) explains which analytics view to use when. [Analytics dashboard tour](#/analytics/dashboard) walks through every page and control, [Metrics explained](#/analytics/metrics) defines each number, and the [Analytics API](#/api/analytics) lets you pull the same data into your own systems.

## Next steps

- [Alerts, monitoring & email notifications](#/analytics/alerts)
- [Manage tokens in the Builder Hub](#/hub/tokens): an access token for the Analytics API
- [Builder Hub overview](#/tools/builder-hub)
