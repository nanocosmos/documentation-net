---
id: hub/accounts
title: Sign in, accounts & usage
description: Get into the Builder Hub as a guest, with a new free account or with your existing login, and keep an eye on your monthly usage.
updated: 2026-11-17
---

You can use the Builder Hub in three ways: as a guest, with a free account, or with the login you already have for the nanoStream Dashboard. This page shows how to get in each way, where you see your usage, and what to do when you need more.

## Which way in?

| You are | Use | What you get |
|---|---|---|
| Just looking | **Skip, just start streaming** | Guest. Test streams on a shared demo account, every demo. Nothing is kept. |
| New to nanocosmos | **No, create a free account** | Your own organisation, every feature, 50 GB of traffic free every month, no credit card |
| An existing customer | **Sign in** with your Dashboard login | Your own organisation, with your contract and no Builder Hub limits |

The account types themselves are explained in [Free account, packages & limits](#/gs/account).

## Create a free account

1. Open [builder.nanocosmos.net](https://builder.nanocosmos.net).
2. Under **What do you want to build with real-time video?**, type what you want to build in a sentence or two, or click one of the examples, and click **Continue**. The hub matches your words to a pre-set use-case profile (an industry experience such as iGaming & Live Casinos or Live Auctions) and shows the tools for it. There is no AI behind this; if nothing matches, you get every tool.
3. At **Do you have a nanocosmos account?**, click **No, create a free account**.
4. Fill in **Company name** (at least 3 characters), **Work email**, **Password** and **Confirm password**, and pick **What is your use case?**. The hub preselects it from the use-case profile your words matched; you can change it.
5. Tick the box to agree to the Terms of Service and Privacy Policy, and click **Start For Free**.
   ![The free sign-up form: Company name, Work email, Password, Confirm password, the use case question, the terms checkbox and Start For Free](https://docs.nanocosmos.net/assets/images/start-signup-c00169570b8cc1aaf10ceb935a0af0a8.webp "Every feature, 50 GB of traffic free every month, no credit card.")

6. The form says **Your account is ready.** Confirm your email from the message in your inbox, then click **Sign in**.

While you wait for the email, **Explore while you wait** lets you look around as a guest.

## Go in as a guest

On the entry page, click **Skip, just start streaming**. You don't need to write anything. You can also click **Continue** and then **Just have a look**.

As a guest, your test streams run on a shared demo account: anyone who knows a stream's name can watch it, so don't stream anything private. Tools that work on your own streams are marked **Sign in** in the menu.

<!-- VERIFY: where "Skip, just start streaming" lands. tools/builder-hub says it opens Instant Live Stream; the live hub code (openDoor('guest')) opens the guest workspace (Home). If no guest session can be created, the hub opens the free sign-up instead. -->

## Sign in as an existing customer

1. On the entry page, click **Sign in** under **Already have an account?** (or **Continue**, then **Yes, sign me in**).
2. Enter the **Email** and **Password** of your nanoStream Dashboard login.
3. Click **Sign in**.

You see your own organisation's streams and the features on your contract. The Dashboard keeps working as before; both use the same login.

## Watch your usage

Signed in with a free account, a bar above every page shows:

- **Traffic this month**, with a bar against the 50 GB. Traffic counts ingest and playout since the 1st of the month (UTC).
- **Concurrent viewers this month**, against the free account's viewer limit.
- **See packages**, which turns into **Choose a package** once you near a limit.

<!-- VERIFY: the live hub (v1.55.x) shows "Concurrent viewers this month: N of max. 10" (FREE_LIMITS.viewers = 10). The brief only allows "every feature, 50 GB, no credit card" for the free account; confirm whether the 10-viewer number may be printed in docs. -->

Once you've used more than half of a limit, the bar warns you that streaming stops at the limit until the free account resets on the 1st of the next month. Production accounts see their traffic and peak viewers in the same place, without limits.

<!-- VERIFY: above 100 % the live banner says "Your free account is about to be closed. Choose a package to keep streaming." gs/account describes a pause until the 1st. Confirm the exact behaviour (pause vs. close). Also: tools/builder-hub and gs/account mention a Home plan line "Free plan · … of 50 GB this month"; that string is no longer in the live hub - the usage bar replaced it. -->

## Upgrade

Click **See packages** in the usage bar or the account menu, or open **Pricing › Packages**. Pick a package and book it through secure checkout; your streams and settings stay as they are. Packages and prices are on [nanocosmos.net/pricing](https://www.nanocosmos.net/pricing/). The full upgrade path is in [Free account, packages & limits](#/gs/account).

## Sign out

Open the account menu (your organisation's name, or **Guest**, in the header) and click **Sign out**, or **Leave guest mode** as a guest.

## What can go wrong

| Message | What to do |
|---|---|
| *That email and password don't match. Please try again.* | Check the login, or click **Forgot password?** to get a reset link by email. |
| *Enter your email and password.* | Fill in both fields. |
| *An account with this email already exists.* | Click **Sign in instead** and use that login. |
| *Could not reach the signup service. Please try again.* | Retry; check your network or proxy. |
| *This account is disabled. Contact support to turn it back on.* | Click **Contact support** in the account menu. |

> [!NOTE]
> **Detailed documentation:** [Free account, packages & limits](#/gs/account) · [Organisation, users & roles](#/tools/users-roles) · [Builder Hub overview](#/tools/builder-hub)

## Next steps

- [Instant Live Stream](#/hub/instant-live-stream): go live in a minute
- [Go Live Workflow](#/hub/go-live-workflow): the guided path on your own stream
