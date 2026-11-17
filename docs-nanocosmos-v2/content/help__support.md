---
id: help/support
title: Get support
description: How to reach nanocosmos support, what to include so your case is solved fast, how to collect player and Webcaster logs, and where support levels are described.
updated: 2026-11-17
---

The nanocosmos support team helps with ingest, playback, security, Analytics and every other part of the platform. A complete first message is the fastest way to a solution, so this page lists what to include and how to collect it.

## Check these first

Many problems have a quick fix. Before you open a case, take a look at:

- [Troubleshooting](#/help/troubleshooting): symptom-by-symptom checks for the most common problems
- [FAQ](#/help/faq): short answers with links
- [Network diagnostics](#/help/network): if the network path may be involved
- **Analytics → Troubleshooting** in the Analytics dashboard: ingest and playout data for one stream and time window

The **nanoStream Diagnostics** Agent Skill runs the support team's first checks against your own streams with your API key. See [Build with AI](#/gs/build-with-ai).

For a tour of the support tools and best practices, watch:

::video[Support, Tools and Best Practices: nanoStream Onboarding](https://www.youtube.com/watch?v=8XThnYENLXs)

## How to reach us

| Need | Where |
|---|---|
| Technical support case | Support form at https://www.nanocosmos.net/support |
| Remote support session (depending on your support level) | Email support@nanocosmos.de to arrange a meeting |
| Packages, quotes, invoices, plan changes | sales@nanocosmos.net or https://www.nanocosmos.net/contact/ |
| Planning a new project | **Get Free Streaming Advice** at https://www.nanocosmos.net/contact/ |

<!-- VERIFY: support email. The current Webcaster support pages use support@nanocosmos.de, while sales moved to sales@nanocosmos.net. Confirm whether a support@nanocosmos.net address exists and which one to publish. -->

If you have a production account with an account manager, you can also contact them directly.

## What to include

Copy this template into your message and fill in what applies:

```text
Organisation:        <organisation name or ID>
Stream name(s):      <XXXXX-YYYYY, ...>
Time window:         <start–end, with time zone, e.g. 2026-11-17 14:05–14:20 CET>
What happens:        <what you see, exact error message or code>
What you expected:   <what should have happened>
Affected:            <all viewers / some viewers / one location / all streams>
Ingest:              <protocol, encoder and version, key settings>
Playback:            <page URL, nanoStream Player version, browser + version, OS, device>
Reproduce:           <steps; every time or intermittent?>
Already tried:       <checks and changes you made>
Attachments:         <console log, network diagnostics, screenshots>
```

Why each item matters:

- **Stream name and organisation** let the team find your stream. A stream ID or UUID also works.
- **Time with time zone** is essential. Logs and Analytics use UTC, and a problem that has stopped can still be traced if the window is exact.
- **Player version and browser** decide which playback technology was used. Some issues only appear in one browser version.
- **The page URL** lets the team see your actual integration, not just the stream.
- **Network diagnostics** show where along the route loss or delay begins. See [Network diagnostics](#/help/network).

> [!WARNING]
> Never send API keys, passwords or long-lived tokens in a support message. If the team needs to test a secure stream, they will ask for what they need.

## Collect logs

### Browser console (player and Webcaster)

1. Open the page with the problem.
2. Open the developer console: **F12** or **Ctrl+Shift+J** on Windows and Linux, **Cmd+Option+J** on macOS.
3. Reproduce the problem.
4. Copy the console output, or save it to a file, and attach it.

### WebRTC internals (Webcaster)

For problems with browser-based ingest in Chrome:

1. While the broadcast runs, open a new tab and go to `chrome://webrtc-internals`.
2. Reproduce the problem.
3. Click **Dump**, download the data, and attach the file.

### Encoder logs

For ingest problems, attach the log from your encoder (OBS, vMix, Wirecast, ffmpeg or a hardware encoder) covering the time window, plus a screenshot or export of its output settings.

## Support levels

How fast support responds, and whether remote sessions or 24/7 coverage are included, depends on your package or agreement. 24/7 support with guaranteed reaction times is available as a commercial option. Compare the packages at https://www.nanocosmos.net/pricing/, or contact sales for a custom agreement.

## Status and incidents

If several of your streams fail at the same time, treat it as urgent: check your ingest webhook first (see [Troubleshooting](#/help/troubleshooting)), then contact support straight away with the stream names and time window.

<!-- VERIFY: the support skill mentions a "nanoStream status page" but gives no URL. Add the public status page link here if one exists. -->

## Next steps

- [Troubleshooting](#/help/troubleshooting)
- [Network diagnostics](#/help/network)
- [Free account, packages & limits](#/gs/account)

> [!TIP]
> **Planning something new?** Talk to a streaming expert before you build. [Get Free Streaming Advice](https://www.nanocosmos.net/contact/)
