---
id: hub/tokens
title: Manage tokens in the Builder Hub
description: Create playback tokens for your viewers and access tokens for the APIs in the Builder Hub, and see token revocation with Guardian on our demo stream.
updated: 2026-11-17
---

**Manage tokens** is where you create tokens in the Builder Hub. A playback token (a JWT) lets a player watch your streams when secure playback is on for your organisation. An access token lets your server, scripts and dashboards call the nanoStream REST API and the Analytics API instead of your API key. The page also shows token revocation with Guardian on our demo stream.

## Who can use it

| You are | What you get |
|---|---|
| Guest | **Show token revocation** on our demo stream. Creating tokens is marked **Sign in**. |
| Free account | Create access and playback tokens, and the revocation demo. |
| Existing customer | The same. Without secure playback, the bar reads *Secure playback is not on your account yet.* with **Upgrade**. |

Open it from **Build › Security › Manage tokens**. It has three cards: **Create an access token**, **Create a playback token** and **Revoke playback tokens**.

## Create a playback token

You need secure playback on for your organisation. The account menu shows **Secure playback** as **On** or **Off**.

1. On **Manage tokens**, click **Create a playback token**.
2. Under **For**, pick one of your streams (live ones are marked **(live)**), or **Every stream of your account**.
3. Under **Valid for**, choose **1 hour**, **24 hours**, **7 days** or **30 days**.
4. Optionally enter a **Tag**, for example `partner-site`, to recognise the token later.
5. Click **Create playback token**.

Under **Your token** you get:

- the token, with **Copy**. The hub doesn't keep it, so copy it now;
- a **Viewer link** that plays the stream with the token;
- the player code that hands the token to the nanoStream Player (`security: { jwtoken: '<the token>' }`);
- a preview **Playing with this token**.

> [!WARNING]
> A token for every stream that leaks plays all of them until it expires. For a live service, create short tokens for one stream on your server and give each viewer their own. See [Security best practices](#/protect/best-practices).

## Create an access token

1. On **Manage tokens**, click **Create an access token**.
2. Under **Valid for**, choose **1 day**, **7 days**, **30 days**, **90 days** or **1 year (the maximum)**.
3. Under **For**, tick the APIs it may call: the bintu API (streams, their settings and states) and the Analytics API (viewers, usage and quality).
4. Optionally add a **Note**, then click **Create access token**.

You get the token, its expiry and token id, and a ready `curl` line for each API (header `x-bintu-token` or `x-access-token`). Quote the token id to support, never the token. An access token acts as you, with your role, and can't be revoked: pick the shortest expiry that works.

If your role can't create tokens with your sign-in alone, the hub asks you to confirm your email and password (**Create with my password**).

## See token revocation

1. On **Manage tokens**, click **Show token revocation**. It runs on our demo stream, guests included.
2. Create a token, and open the player link in a second browser or on your phone.
3. Click **Revoke Token**. Every player using the token disconnects at once.

To revoke tokens of your own streams, use the token API or the Guardian page of nanoStream Analytics, as described in [Token revocation & session control](#/protect/revocation). A token can only be revoked if it was created as revocable.

<!-- VERIFY: the hub's Create a playback token sends no "revocable" flag (bintu /v1/token with groupid, exp, tag; or the token service /api/v1/splay). protect/revocation says tokens created in the Builder Hub are always revocable. Confirm the default before stating either way. The revocation demo runs in an embedded page; its labels (Revoke Token) come from the old hub docs and protect/revocation. -->

## What can go wrong

| Message | What to do |
|---|---|
| *Secure playback is off for …* | Your streams play without a token, so there's nothing to create. Click **Ask for secure playback** to request it. |
| *The token could not be created: …* | Check that you're signed in with a role that may create tokens (`nanoAdmin` or `nanoUser`). |
| *Pick at least one API.* | Tick the bintu API, the Analytics API, or both. |
| *That email and password don't match.* | Re-enter your login when confirming your password. |
| A hub player says *Secure playback is on, and no playback token could be created.* | Sign out and sign in again with an admin login of your organisation. |

> [!NOTE]
> **Detailed documentation:** [Playback tokens](#/protect/tokens) covers every token option and the token API for your backend. [Token revocation & session control](#/protect/revocation) covers revoking tokens. Access tokens and API keys are explained in the [APIs & SDKs overview](#/api/overview).

## Next steps

- [Security overview](#/protect/overview)
- [nanoStream Guardian](#/protect/guardian)
- [Builder Hub overview](#/tools/builder-hub)
