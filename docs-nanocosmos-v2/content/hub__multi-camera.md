---
id: hub/multi-camera
title: Multi-Camera in the Builder Hub
description: Group your own streams as camera angles and cut between them live with Set up multi-camera, or watch the Multi-Camera Preview without an account.
updated: 2026-11-17
---

**Set up multi-camera** turns several of your streams into one Multi-Camera stream group and lets you cut between the angles live. Your viewers watch one continuous video; you decide which camera is on air, and every player follows. The **Multi-Camera Preview** demo shows the same thing on four camera angles we stream.

## Who can use it

| You are | What you get |
|---|---|
| Guest | **Set up multi-camera** is marked **Sign in**; clicking it opens the sign-in form. **Multi-Camera Preview** under **Demos** works without an account. |
| Free account | The tool on your own streams, and the Multi-Camera Preview under **Demos**. |
| Existing customer | The tool on your own streams. The preview opens from **See it with sample cameras** on the tool page. |

<!-- VERIFY: the live hub (AUDIENCE map) shows Set up multi-camera to every production account and has no feature check for it; the Real-Time API docs say Multi-Camera Switching needs a business upgrade (see the VERIFY on exp/multi-camera). -->

## Before you start

- A free account or your existing nanocosmos login.
- One encoder per camera angle, sending RTMP (OBS, vMix, ffmpeg or a hardware encoder), or existing streams of your organisation to use as angles.

## Set up your cameras

1. Open [builder.nanocosmos.net](https://builder.nanocosmos.net), sign in, and choose **Build › Stream › Set up multi-camera**. The tool opens with your hub sign-in, so its **Connect** step is already done.
2. **Camera Angles:** choose how many angles you need. **Create new** makes a fresh stream for each angle; **Use existing** lets you pick streams your organisation already has (**Refresh streams** reloads the list). Click **Configure Streams**.
3. **Stream Group (Room):** enter a **Group Name**, or leave it blank to have one generated, and click **Create Stream Group**. Reusing a name picks up an earlier group: its angles are replaced, and the angle on air stays on air.
4. **Control:** the player shows what your viewers see. Click a camera, or press **1** to **6**, to cut. The **Event log** lists every switch.
5. Click **Copy player link** to get the link for your viewers. **How it works & API** shows the ingest details for each angle and the API calls for your group. Start one encoder per angle with those details.

### Just want to look first?

On the tool page, **See it with sample cameras** opens the **Multi-Camera Preview**: four camera angles we stream, cut to one program output. Click an input, press **1** to **4**, or use **Take Next** (Space). The bar above it reads *Sample content: four camera angles we stream for this demo.* Nothing there touches your account.

## What you get

- A stream group (room) that holds your camera angles, with one angle on air.
- A player link your viewers open to watch the program output. Late joiners start on the angle that is on air now.
- A log of every cut you made.

To cut from your own application instead of the hub, use the [nanoStream Real-Time API](#/api/realtime): one call sets up the group, one call switches the angle.

## What can go wrong

| Problem | What to do |
|---|---|
| A tile or the program output stays black | That angle isn't live yet. Start its encoder with the ingest details under **How it works & API**. |
| The tool asks you to sign in | You're a guest. Sign in or create a free account; the preview works without one. |
| You want each viewer to choose their own angle | Multi-Camera switches the program for everyone. Use [Multi-Player](#/hub/multi-player) instead. |

> [!NOTE]
> **Detailed documentation:** [Multi-Camera](#/exp/multi-camera) explains how switching works, the player URL and the API calls step by step. The endpoints are in the [nanoStream Real-Time API](#/api/realtime) reference.

## Next steps

- [Multi-Player in the Builder Hub](#/hub/multi-player)
- [Demos](#/hub/demos)
- [Builder Hub overview](#/tools/builder-hub)
