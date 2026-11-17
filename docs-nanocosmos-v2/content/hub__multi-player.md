---
id: hub/multi-player
title: Multi-Player and Live wall in the Builder Hub
description: Watch several live streams in one player with the Multi-Player demo, and every live stream of your own on the Builder Hub Live wall.
updated: 2026-11-17
---

Multi-Player shows several live streams on one page: in tabs, side by side, or as a list. In the Builder Hub you try it in the **Multi-Player** demo on four streams we run. For your own streams, the **Live wall** plays everything that is live right now, muted, side by side.

Multi-Player lets the viewer watch or pick among several streams. To cut one program between camera angles for every viewer, use [Multi-Camera](#/hub/multi-camera) instead.

## Who can use it

| You are | Multi-Player demo | Live wall |
|---|---|---|
| Guest | Yes, under **Demos › Stream** | Your test streams of this session |
| Free account | Yes, under **Demos › Stream** | Every live stream of your organisation |
| Existing customer | Not in the menu | Every live stream of your organisation |

<!-- VERIFY: the live hub's AUDIENCE map shows the Multi-Player demo to guests and free accounts only. -->

## Try the Multi-Player demo

1. Open [builder.nanocosmos.net](https://builder.nanocosmos.net) and choose **Demos › Stream › Multi-Player**.
2. Four live streams play in one player, each on its own tab. Switch between the tabs.
3. Use the layout buttons to watch them all together: **2×2**, a **list**, or **tabs**.
4. Use **Play**, **Pause** and **Add Stream** to bring in a stream of your own by its name.

**Learn how it works** sums up what to look for. Signed in, it ends with **Watch your own streams on the Live wall →**.

## Watch your own streams on the Live wall

1. Sign in, or continue as a guest and create a test stream with [Instant Live Stream](#/hub/instant-live-stream).
2. Open **Streams** in the menu (or your industry's word, for example **Tables**), then the **Live wall** tab. **List** takes you back to the stream list.
3. Every stream that is live right now plays muted, side by side, with its stream name and up to two tags.
4. The wall updates on its own: new live streams are added and finished ones removed, without restarting the players that are still playing. Click **Refresh** to check straight away.

If your organisation has secure playback on, each tile creates its playback token itself and shows *Starting secure playback…* meanwhile.

<!-- VERIFY: the Live wall loads at most 24 live streams (bintu query quantity=24 in the live hub); confirm whether to state this limit. -->

## What you get

- In the demo: a feel for tabbed and grid layouts with several low-latency players in sync.
- On the Live wall: a monitoring view of everything you have live, without opening each stream.

To build the same on your own website, create one nanoStream Player per stream, as shown in [Multi-Player](#/exp/multi-player).

## What can go wrong

| Message or problem | What to do |
|---|---|
| *Nothing is live right now.* | Start your encoder, or click **Go live** to open Instant Live Stream. |
| *Sign in or explore as a guest to see your live streams here.* | Choose how to come in first: sign in, create a free account, or continue as a guest. |
| *Secure playback is on, and no playback token could be created.* | Sign out and sign in again with an admin login of your organisation. |
| A tile stays black | The stream has probably just stopped. Finished streams leave the wall at the next update; click **Refresh** to check now. |

> [!NOTE]
> **Detailed documentation:** [Multi-Player](#/exp/multi-player) explains how to put several players on your own page. Stream switching inside one player is in [Player features](#/player/features).

## Next steps

- [Multi-Camera in the Builder Hub](#/hub/multi-camera)
- [Demos](#/hub/demos)
- [Builder Hub overview](#/tools/builder-hub)
