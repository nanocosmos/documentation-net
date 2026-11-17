---
id: analytics/alerts
title: Alerts, monitoring & email notifications
description: How nanoStream detects ingest problems, where you see alerts and advices, what each alert code means, and how to get alert emails.
updated: 2026-11-17
---

Alerts tell you when an ingest stream has a problem, often before a viewer notices. Advices point out settings you could improve. Both are on for every organisation by default; you only decide where you want to see them and who gets the emails.

Alerts currently cover the first mile: from your encoder, through your internet provider, to the nearest ingest server.

## Where you see alerts

| Place | What you get |
|---|---|
| nanoStream Dashboard › **Alerts** ([dashboard.nanostream.cloud/alerts](https://dashboard.nanostream.cloud/alerts)) | All alerts and advices of your organisation, with details and suggested actions |
| nanoStream Dashboard bell icon | Active alerts of the last 15 minutes. A red bell means a critical alert. |
| [nanoStream Analytics dashboard](#/analytics/dashboard) › **Troubleshooting › Alerts** | Alerts of one stream over the past four weeks, with charts of what triggered them |
| Builder Hub › **View analytics** › **Health** board | Current ingest alerts next to playback health |
| Email | A message per stream when an alert starts, every 12 hours while it lasts, and when it is resolved |
| [Analytics API](#/api/analytics) | Alerts for your own monitoring |

![nanoStream Dashboard Notifications page with counters per severity, the Alerts Overview table and the Advices Overview table](https://docs.nanocosmos.net/assets/images/alerts-overview-7a718eb3bda0bc66cbb5aac7560db84c.png "The Dashboard's alerts page: counts by severity on top, then each alert and advice with its code, stream and first detection time.")

## Severity levels

| Severity | Priority | Meaning |
|---|---|---|
| Critical | Highest | Fundamental impact on the stream. Handle these first. |
| Moderate | High | Urgent. Handle next if no critical alert is open. |
| Minor | Low | May partly affect stream quality |
| Advice | Info | Unused potential in your setup. Not urgent. |

## How detection works

- Every minute, the system analyses the last 5 minutes of ingest logs: four RTMP stat events per minute, 20 in total.
- Detection runs about 3–4 minutes behind real time. Allow up to 9 minutes from a problem to its alert.
- Each alert has a category and a unique code.

## Alert codes

### General: 21000–21999

| Code | Type | Meaning | What to do |
|---|---|---|---|
| 21001 | Stream offline (expected online) | A stream you listed as expected online is offline. Only returned by the custom alerts API route, where you name those streams. | Restart the stream |

### Stability: 22000–22999

| Code | Type | Meaning | What to do |
|---|---|---|---|
| 22000 | Continuous restarts | The ingest starts and stops repeatedly: at least three restarts within 5 minutes | Restart the stream |
| 22001 | Continuous restarts with low performance | Repeated restarts plus performance problems | Check the encoder's internet connection (run a speed test), then restart the stream manually |
| 22010 | Inactive ingests | The ingest is connected but sends no data | Check the encoder or source configuration and make sure it is sending |
| 22011 | Inactive and active ingests | The stream has inactive and active connections at once | End all unintended (inactive) ingests so only the active one remains |

### Performance: 23000–23999

Raised from the [stream time ratio](#/analytics/metrics#ingest-health) (STR): when the average STR is 0.9 or lower, at least five values are classified.

| Code | Type | Condition | Meaning | What to do |
|---|---|---|---|---|
| 23001 | Suboptimal performance | 0.93 ≥ STR > 0.86 | Ingest isn't optimal; apps that rely on ultra-low latency may be affected | Restart the stream, then run a bandwidth speed test |
| 23002 | Poor performance | STR ≤ 0.86 | Ingest is malfunctioning | Restart the stream, then run a bandwidth speed test |

<!-- VERIFY: thresholds copied from the old Alerting page. The trigger says "average ≤ 0.9" while the Suboptimal band starts at 0.93 — confirm the exact rule. -->

### Infrastructure: 24000–24999

Detected on passthrough (non-transcoded) streams. These can be invisible in the stream itself but lead to critical problems, so treat them as an early warning.

| Code | Type | Meaning |
|---|---|---|
| 24100 | General duplicated ingests | The same stream name is ingested more than once |
| 24101 | Multiple infrastructures | Duplicates on different infrastructures |
| 24102 | Multiple locations | Duplicates from different locations |
| 24103 | Multiple IPs | Duplicates from different IP addresses |

What to do for all 24xxx codes: stop every ingest using that stream name on all machines, encoders and locations, then restart only the intended one. Review your ingest workflow, for example a backup encoder pushing to the same stream name.

### Advices

| Code | Meaning | What to do |
|---|---|---|
| 29001 | High ingest bitrate may affect playback on slow connections. Raised for non-ABR streams above 4 Mbit/s. | Use [Adaptive Bitrate Streaming](#/process/abr) with transcoding profiles |

## Handle an alert

1. **Read the alert.** In the nanoStream Dashboard, select it to open the side panel with severity, code, stream name, first detection, alert ID, message and ingest connection details (provider, server, location, resolution, IP). The panel suggests actions for its code.
2. **Watch the stream.** Click **Open Playout** and look for buffering, stuttering, visual errors or connection problems.
3. **Restart the ingest.** A hard restart of the encoder or ingest connection often clears the problem.
4. **Investigate.** Click **Troubleshooting** to open the stream in the Analytics dashboard, already filled in. Look for drops in bitrate or STR, or errors, during the alert.
5. **Get help.** If the alert persists, click **Open Support Ticket** and include the alert details.

If an alert keeps coming back despite fixes, review your streaming workflow with performance measurements, or [Get Free Streaming Advice](https://www.nanocosmos.net/contact/).

## Email notifications

Email notifications tell you about alerts without having to watch a dashboard or build your own monitoring. Per stream, an email is sent:

- when a new alert is detected,
- every 12 hours while it stays active,
- when it is resolved.

Each email contains:

| Section | Fields |
|---|---|
| Alert | Name, severity, message, code, alert ID, first detection time, alert age |
| Stream | Stream name, stream tags, stream group ID, transcoded streams |
| Links | Troubleshooting page, test playback page with live quality metrics, email subscription management |

To add or remove recipients, open the subscription management page from the link in any alert email, or in the nanoStream Analytics dashboard. Up to two recipients can be configured; to reach more people, forward from one of them with a rule in your email client.

<!-- VERIFY: recipient limit (2) and the subscription page URL come from the support reference (metrics.nanocosmos.cloud/alertConfig/email, which returned 404 on 2026-11-17); the docs page does not mention either. Confirm the URL and limit. -->

## Alerts in your own monitoring

The [Analytics API](#/api/analytics) has two alert routes at `https://metrics-api.nanostream.cloud`:

| Route | What it returns |
|---|---|
| `GET /v2/alerting/ingest` | All alerts and advices for live ingest streams in the last 5 minutes |
| `POST /v2/alerting/ingest/custom` | The same, plus: exclude streams from detection, or name streams that must be online (raises 21001 when they aren't) |

These routes always cover the last 5 minutes, so poll them, for example every minute. For history, use the Troubleshooting page.

The API also has routes to manage alert email and webhook receivers. Change receivers in the Analytics dashboard where you can see the result: replacing the receiver list by mistake stops alert delivery for the whole organisation.

> [!TIP]
> **Try it in the Builder Hub:** open **View analytics** and check the **Health** board for current ingest alerts. See the [Builder Hub guide](#/hub/analytics). [Start for Free](https://builder.nanocosmos.net)

## Next steps

- [Metrics explained](#/analytics/metrics): stream time ratio, frame delay and bitrate
- [Analytics dashboard tour](#/analytics/dashboard): the Troubleshooting page
- [RTMP ingest & encoder settings](#/ingest/encoders): avoid the common causes
- [Get support](#/help/support)
