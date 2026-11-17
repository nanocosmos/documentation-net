---
id: tools/dashboard
title: nanoStream Dashboard
description: A tour of the nanoStream Dashboard - sign-in, the stream list, creating and configuring streams, code snippets, the Webcaster and the organisation page.
updated: 2026-11-17
---

The nanoStream Dashboard at [dashboard.nanostream.cloud](https://dashboard.nanostream.cloud) is the full console for your organisation: every stream setting, Live Processing, push URLs, code snippets, API keys, webhooks, and users and roles. It runs side by side with the [Builder Hub](#/tools/builder-hub) on the same login and the same streams. Use the hub to try and build; use the Dashboard when you need the full configuration.

## Sign in

1. Go to [dashboard.nanostream.cloud/auth](https://dashboard.nanostream.cloud/auth).
2. Enter your email and password (the same as in the Builder Hub) and click **Sign In**.

New to nanocosmos? Create your free account in the [Builder Hub](https://builder.nanocosmos.net), then sign in here with the same email and password. See [Quickstart](#/gs/quickstart).

### Join an organisation by invitation

A `nanoAdmin` of an organisation can send you an invitation link with a role already set.

1. Open the link.
2. Enter your **Email** and **Password** and accept the terms.
3. Click **Start Streaming**, then confirm your email from the verification message.
4. Sign in. You are now part of the inviting organisation, with the role the inviter chose.

See [Organisation, users & roles](#/tools/users-roles).

## Home

The start page sums up your organisation:

- **Stream counts**: how many streams are live, created, ended and so on.
- **Usage breakdown**: this month's **Ingest**, **Playout** and **Total** traffic, each with a chip that compares it with last month.
- **Usage Trends**: a monthly bar chart. Click a bar or **Open Overview** for a comparison table.

Alerts are available on every page from the alert icon in the top bar, next to the profile menu. See [Alerts, monitoring & email notifications](#/analytics/alerts).

## Streams

[dashboard.nanostream.cloud/stream](https://dashboard.nanostream.cloud/stream) lists every stream of your organisation:

| Column | What it shows |
|---|---|
| State | `created`, `live`, `ended` or `locked` (see [Stream states](#/gs/concepts)) |
| Stream ID | The stream's UUID; for an ABR stream also the stream group ID |
| Stream name | `XXXXX-YYYYY`: organisation hash and stream part |
| Options | Whether the stream is a Visual Enhancement stream (overlay or delay) |
| Streamgroup | **Streamgroup (n Playouts)** for ABR streams, **Single Stream** otherwise |
| Last Updated | Last change, in UTC |
| Tags | The stream's tags |

Expand an ABR row to see the passthrough and each transcoded stream. Choose 25, 50, 100 or 150 streams per page at the bottom.

### Filter and search

- **State**: live, created, ended, locked. `deleted` streams are hidden from the list; select that state explicitly to see them.
- **Tags**: type at least three characters for suggestions, then press Enter.
- **Date**: Today, Yesterday, This Week, This Month, Past Month, Last 3 Months.

To jump to a stream, use the search field in the top bar. It needs the exact stream ID or stream name (`XXXXX-YYYYY`), is case-sensitive and makes no suggestions.

## Create a stream

Open [dashboard.nanostream.cloud/stream/create](https://dashboard.nanostream.cloud/stream/create). Every section is optional:

| Section | What you set |
|---|---|
| Tags | Labels to organise streams by customer, event, region or workflow. Type a tag and press Enter; from the third character the Dashboard suggests tags you've used. |
| Transcoding Profiles | Extra qualities for Adaptive Bitrate Streaming. Live transcoding is preselected; adjust the profiles. Each profile's bitrate must be lower than the ingest bitrate and the profile above it. See [ABR](#/process/abr). |
| Live Processing | Thumbnails, motion clips, recording and live replay. **Sync settings across profiles** applies the same settings to every quality of the group. See [Live Processing](#/process/live-processing). |
| Live Captions | AI Live Captions: the speech recognition engine, the spoken (source) language and the translation (target) languages. See [AI Live Captions](#/exp/captions). |
| Timecode | **Add timecode** injects a timecode at an interval from 500 ms to 3,600,000 ms (1 hour). Default 2,000 ms; 1,000 to 5,000 ms recommended. See [Tags & metadata](#/process/tags). |

![The Create New Stream page in the nanoStream Dashboard: Tags, Transcoding Profiles, Live Processing (Thumbnail, Motion Clip, Live Replay, Recording), Live Captions and Timecode, with the Create new stream button](https://docs.nanocosmos.net/assets/images/create-stream-1640d49d53ea7e4732c1652d0aae628c.png "Everything a new stream can have is set on one page; skip any section you don't need.")

Live Processing, Live Captions and Timecode need the feature on your organisation (see **Enabled Packages** below).

Click **Create New Stream**. The instructions page opens, with everything to start and share the stream:

- **Start the Ingest**: the RTMP stream name and RTMP URL, with copy buttons.
- **Access the Web Playout**: the playout URLs.
- **Code Snippets**: the player code for your page.
- Buttons for the **Stream Overview**, **Start nanoStream Webcaster** and **Watch Stream**.

You can reopen this page later with **Get Instructions** on the stream.

## A single stream

Click a stream to open its overview. The header shows its state, creation date, whether it is a stream group or a single stream, whether it is secured, and its ID. The quick actions are:

- **Start nanoStream Webcaster**, **Watch Stream**, **Get Instructions**
- **Stop & Lock Stream** (only while live, and only with permission)
- **Delete Stream** (only with permission)

The tabs:

| Tab | What's in it |
|---|---|
| Stream Overview | Stream or stream group details (ID, updated at, timecode, tags, **Push URL**), the RTMP ingest stream name and URL, each quality of an ABR group with **Add Profile**, the secure playback token (if enabled), the H5Live live playout and iframe URLs, and VOD recordings by session |
| Live Processing | Assets per process: thumbnails and motion clips (with **Refresh**), live replay files with replay and clip & share access, recording files |
| Live Captions | The captions player with a language selector, the current setup (engine, source and target languages) with **Edit** and **Remove**, and the captions token |
| Visual Enhancements | Overlay and Delay streams derived from this one |
| Code Snippets | Ready-to-use player code |

Tags and the push URL are editable depending on your role. The push URL forwards the stream to another platform; see [Restream to YouTube, Facebook & other platforms](#/process/restream).

### Code snippets

The **Code Snippets** tab offers a Live Captions player snippet, an iframe snippet and an HTML (JavaScript) snippet, filled in with the stream's playout name. For the iframe and HTML snippets you can set:

| Setting | Effect in the snippet |
|---|---|
| MOQ | MOQ (Media over QUIC) playback on or off |
| Start Quality (ABR streams) | **Automatic Switch**, **Original Quality** or a transcoding profile; sets `options.adaption.rule` and `startIndex` |
| Latency Control Mode | `classic`, `balancedadaptive` or `fastadaptive`; sets `playback.latencyControlMode`. See [Latency](#/play/latency). |

If your organisation uses secure playback, **Token Settings** creates a custom playback token for the snippet. More in [Embed the player on your website](#/play/embed).

<!-- VERIFY: the Dashboard docs show the iframe snippet with embed version 1.3.3, while the current embed is 2.0.0 (nanoplayer_embed_detailed). Check which version the live Dashboard snippet uses. -->

### Visual Enhancements

Visual Enhancements create a new stream derived from the original, which stays untouched:

- **Overlay** adds a watermark image, with an optional delay (0 to 60 seconds) and a profile for bitrate and frame rate. Watermarks are uploaded in the watermark manager at [studio.nanostream.cloud](https://studio.nanostream.cloud/) with your Dashboard login. Enter the file name without extension, exactly as uploaded (case-sensitive); it isn't validated.
- **Delay** outputs the stream delayed by 0 to 60 seconds.

Each shows a **Target ID** for the derived stream group and can be edited or removed at any time.

<!-- VERIFY: the watermark manager at studio.nanostream.cloud is called "nanoStream Studio" in the old docs; confirm its current product name so it isn't confused with nanoStudio. -->

## nanoStream Webcaster

Stream from the browser without installing anything: open [dashboard.nanostream.cloud/webcaster](https://dashboard.nanostream.cloud/webcaster), or **Start nanoStream Webcaster** on a stream, and create or select a stream.

1. Choose camera and microphone. In **Settings** (when not live) you can pick camera or screen sharing, the maximum video bitrate, resolution and frame rate, and the audio device and bitrate.
2. Click **Start Streaming** in the toolbar. The toolbar also toggles camera and audio and gives you the playout link.
3. Watch the statistics: packet loss, round-trip time, send delay, audio and video bitrate and frame rate.

To build the Webcaster into your own page, see [nanoStream Webcaster](#/webcaster/overview).

## Organisation

Open [dashboard.nanostream.cloud/organisation](https://dashboard.nanostream.cloud/organisation) from the profile icon (desktop) or the **Account** section of the menu (mobile). The top shows your organisation name with your **Support Level** and **Analytics Level**. Two tabs:

### Overview

| Section | What it shows |
|---|---|
| Enabled Packages | Which features your organisation has: Live Processing (thumbnail, motion clip, recording, live replay), H5Live Player, Webcaster, Transcoding, Secure Playback, Video on Demand (VOD), Metadata. Missing ones show **Upgrade needed**. |
| API Access | Depending on your role: your session token (bintu token), the **API Key** (full access, `nanoAdmin` only) and the **Player Key**. See [APIs & SDKs overview](#/api/overview). |
| Webhook Config | The endpoint that receives stream event notifications. See [Webhooks](#/api/webhooks). |
| VOD Public Accessibility | Whether VOD content can be read through the API without authentication |
| Tags | Every tag used in the organisation |

Webhook and VOD settings are editable depending on your role.

> [!WARNING]
> The API key is a master key. Keep it out of web pages, client-side JavaScript, repositories and forums. Prefer expiring access tokens for services.

### User Management

Lists the users of your organisation, invites new ones and changes roles. See [Organisation, users & roles](#/tools/users-roles).

## Coming from Dashboard v4

Version 5 changed the layout, not the workflows: the stream counts span the full width, alerts moved to the icon in the top bar, monthly usage became the usage breakdown with **Usage Trends**, a single stream is split into tabs, and the organisation page has separate **Overview** and **User Management** tabs.

> [!TIP]
> **Try it in the Builder Hub:** go live, set up ABR, captions and branded outputs on the same streams, with guided tools. [Start for Free](https://builder.nanocosmos.net)

## Next steps

- [Organisation, users & roles](#/tools/users-roles)
- [Builder Hub, Dashboard or API: which to use](#/tools/which-tool)
- [Stream from your own encoder and embed the player](#/gs/first-stream)
- [APIs & SDKs overview](#/api/overview)
