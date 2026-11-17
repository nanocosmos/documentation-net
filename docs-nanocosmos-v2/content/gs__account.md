---
id: gs/account
title: Free account, packages & limits
description: What the free account includes, what happens when you reach 50 GB, how to upgrade to a package, and how existing customers' accounts work.
updated: 2026-11-17
---

You start on nanocosmos with a free account: every feature in the platform, 50 GB of traffic free every month, no credit card. When you're ready for a real audience, you book a package or ask for a custom quote. This page explains the account types, the free account's limits and how to upgrade.

## Account types

| | Guest | Free account | Production account |
|---|---|---|---|
| How you get it | **Skip, just start streaming** or **Just have a look** in the [Builder Hub](https://builder.nanocosmos.net) | **No, create a free account** in the Builder Hub | Your contract with nanocosmos; sign in with your existing login |
| Streams | Test streams on a shared demo account, not kept | Your own streams | Your own streams |
| Features | Instant Live Stream, Set up Adaptive Bitrate and every demo | Every feature in the platform | The features on your contract |
| Traffic | Shared demo account | 50 GB free every month | As agreed in your contract |

Guests are covered in the [Quickstart](#/gs/quickstart#guest-test-streams-vs-streams-in-your-organisation). The rest of this page is about the free account and packages.

## Create a free account

1. Open the [Builder Hub](https://builder.nanocosmos.net).
2. Describe what you want to build and click **Continue**, then **No, create a free account**. (Or click **Sign in › Create a free account**.)
3. Enter **Company name**, **Work email**, **Password**, **Confirm password** and **What is your use case?**, and accept the terms.
4. Click **Start For Free**, confirm your email, then sign in.

Your free account is a full organisation: you can sign in to the [nanoStream Dashboard](#/tools/dashboard) with the same email and password, create API keys and invite users.

> [!NOTE]
> New accounts are created in the Builder Hub, as free accounts. The nanoStream Dashboard's old sign-up page is no longer the way in for new users.

<!-- VERIFY: can a free account sign in to dashboard.nanostream.cloud with the hub credentials and use the Dashboard fully (API key, invites)? Both use the same bintu login, so it should; confirm. -->

## What the free account includes

- Every feature in the platform, on your own streams: ingest over RTMP, SRT and WebRTC/WHIP, the nanoStream Player with MOQ (Media over QUIC), live transcoding for Adaptive Bitrate Streaming, Live Processing (recording, replay, thumbnails, clips), AI Live Captions, nanoStudio Chroma, playback tokens and nanoStream Analytics.
- 50 GB of traffic every month.
- Free support.
- No credit card.

The free account is made for building and testing before a real audience watches. It also has a limit on viewers watching at the same time; the **Packages** page in the Builder Hub shows it next to each package.

<!-- VERIFY: the live Builder Hub (v1.55.8) calculates the free account with 10 concurrent viewers and 1 ingest channel (FREE_LIMITS / PKG), and its sign-up copy says "50 GB and 10 viewers". The brief only allows "every feature, 50 GB, no credit card" - confirm whether the 10-viewer limit may be stated in docs. -->

### How traffic is counted

Traffic is the data delivered to your viewers plus the data your encoders send in, counted from the first of each month (UTC). The features you use count against the same 50 GB: live transcoding, nanoStudio Chroma, AI Live Captions and Live Processing don't have separate free allowances on the free account.

You see your usage in the Builder Hub:

- the usage bar at the top of **Home**, for example *Free account · Traffic this month: 12.4 GB of 50 GB*, with **See packages**
- the **Traffic this month** tile on Home, with a bar against the 50 GB
- the usage banner, which warns you once you've used more than half of the month's limit

## What happens at 50 GB

When you reach the month's limit, streaming on your free account stops until the free account resets on the first day of the next month, or until you book a package. The features on your streams stop with it.

To keep streaming without a break, book a package before you reach the limit. Your streams and settings stay as they are when you move to a package.

<!-- VERIFY: the hub banner says "At the limit, streaming stops until <1st of next month>, when your free account resets", but once usage is over 100 % it says "Your free account is about to be closed." Confirm the exact behaviour at and above 50 GB (pause vs. close, and any grace) before publishing. -->

## Upgrade to a package

Packages add traffic, ingest channels, peak viewers and support. Current packages and prices are on [nanocosmos.net/pricing](https://www.nanocosmos.net/pricing/) and in the Builder Hub.

1. In the Builder Hub, open **Pricing › Packages**, or click **See packages** on Home, or **Upgrade: see packages** in the account menu.
2. Pick **Monthly** or **Yearly** billing.
3. Click **Book** on the package you want. A secure checkout page opens in a new tab.
4. Complete the payment there.

For larger audiences, more streams, a contract or custom terms, click **Ask for a quote** in the Custom column, or [contact our team](https://www.nanocosmos.net/contact/). To get a quote faster, include your peak viewers, how many streams run at the same time, and how often you stream. The Builder Hub's **Traffic calculator** estimates your monthly traffic from streams, viewers, bitrate and hours.

### What every package includes

Every package runs the whole platform: the nanoStream CDN, Player and Webcaster; playback over MOQ with H5Live fallback; ingest over RTMP, SRT, WebRTC and WHIP; nanoStream Analytics (dashboard and API); Live Processing; token security with misuse and DDoS protection; 24/7 monitoring with auto-failover; GDPR, CCPA and ISO compliance. Add-ons such as more live transcoding channels, more nanoStudio Chroma backgrounds and secure playback are listed on the pricing page.

### Change your package later

Write to us and we move your account to the new package. Your streams and settings stay as they are. Questions about invoices and payment methods go to [sales@nanocosmos.net](mailto:sales@nanocosmos.net).

## Production accounts

Existing customers sign in to the Builder Hub with their nanoStream Dashboard email and password. Your contract applies there, with no Builder Hub limits and no traffic bar. The account menu lists your account's features, each **On** or **Off**.

If a feature is off, its tools stay in the menu marked off, and its demos stay under **Demos** so you can see what it does. Where a feature can be added, **Upgrade** opens an email to our sales team with the feature and your organisation filled in. In the nanoStream Dashboard, the same information is under **Enabled Packages** on the organisation page, where a missing feature shows **Upgrade needed**.

## Account access

| Problem | What to do |
|---|---|
| Forgot your password | Click **Forgot password?** on the sign-in form. You get an email with a link to set a new one. |
| *That email and password don't match* | Check for typos, or reset your password. |
| *Your session ended* | Sign in again. |
| *This account is disabled* | Contact support from the account menu to turn it back on. |
| You need to join a colleague's organisation | Ask a `nanoAdmin` of that organisation for an invitation link. See [Organisation, users & roles](#/tools/users-roles). |

## Next steps

- [Quickstart: live in 5 minutes](#/gs/quickstart)
- [Builder Hub](#/tools/builder-hub)
- [nanoStream Analytics overview](#/analytics/overview): check traffic and peak viewers before you pick a package
- [Get support](#/help/support)
