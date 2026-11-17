---
id: hub/replay
title: Live replay in the Builder Hub
description: See Live replay in the Live & Replay Player demo, then turn it on for your own streams in the Go Live Workflow or Instant Live Stream.
updated: 2026-11-17
---

Live replay lets viewers drag the timeline back while a stream is still live, then jump straight back to the live edge, all in one player. In the Builder Hub you see it first in the **Live & Replay Player** demo on a stream we run, then use it on your own streams.

Live replay is not the same as **Record on demand**: replay rewinds the whole running stream, while On-Demand Recording makes separate files of moments you pick. See [On-Demand Recording in the Builder Hub](#/hub/recording).

## Who can use it

| You are | What you get |
|---|---|
| Guest | The **Live & Replay Player** demo under **Demos › Stream**. |
| Free account | The demo, and replay on your own streams. |
| Existing customer | Replay on your own streams when it's on for your organisation. The account menu lists **Replay** as **On** or **Off**. |

<!-- VERIFY: the live hub's AUDIENCE map shows the Live & Replay Player demo to guests and free accounts only, so production accounts don't see it in the menu. Confirm whether production accounts should get it as a "discover" demo when Replay is off. -->

## Watch the demo

1. Open [builder.nanocosmos.net](https://builder.nanocosmos.net) and choose **Demos › Stream › Live & Replay Player**. No stream, encoder or account needed.
2. The player starts at the live edge.
3. Drag the timeline back to rewind. The stream keeps running live in the background.
4. **Player Info** shows whether you're watching live or replay. Click once to jump back to live.

**Learn how it works** in the toolbar sums up what to look for. As a guest, it ends with **Start For Free →**; signed in, with **Record your own stream →**, which opens Record on demand.

## Use replay on your own streams

Two tools switch replay on for the stream they create:

| Tool | How replay is set | What you get |
|---|---|---|
| [Go Live Workflow](#/hub/go-live-workflow) (free account or your login) | The **Live Replay** step, on by default for a new stream. It only shows when your organisation has live replay. | After you stop your encoder, **Watch Replay** and **Copy Replay link** appear about 1–2 minutes later. |
| [Instant Live Stream](#/hub/instant-live-stream) (guests too) | **Live Processing: replay**, on by default | Viewers can rewind while you're live; the **Embed code** is the player with rewind. |

1. Sign in, open **Build › Stream › Go Live Workflow**, and pick or create a stream.
2. Leave **Live Replay** on.
3. Go live from your encoder, watch the stream, and stop when you're done.
4. Wait for **Watch Replay**, then share it with **Copy Replay link**.

Replay needs a recording of the stream, made by Live Processing. Without it the player still plays live, just without the seek bar.

## What you get

- A player that plays live and lets viewers rewind, without leaving the page.
- After the stream ends, the same player keeps playing the recording.

To put the Live & Replay player on your own website, follow [Live replay](#/exp/replay).

## What can go wrong

| Problem | What to do |
|---|---|
| No seek bar on your own stream | Replay isn't on for the stream or organisation. Check **Replay** in the account menu; on **Off**, contact support. |
| No **Live Replay** step in the Go Live Workflow | Live replay isn't on for your organisation. Contact support. |
| No replay after the stream | **Live Replay** was off for that run, or the replay is still being prepared. Wait 1–2 minutes. |
| You only see the demo | You're a guest. Create a free account to use replay on your own streams. |
| You wanted separate clips of key moments | That's On-Demand Recording. Open **Record on demand**. |

> [!NOTE]
> **Detailed documentation:** [Live replay](#/exp/replay) covers how the Live & Replay player works, how to switch replay on and how to embed it. [Live Processing](#/process/live-processing) covers the recording behind it.

## Next steps

- [On-Demand Recording in the Builder Hub](#/hub/recording)
- [Demos](#/hub/demos)
- [Builder Hub overview](#/tools/builder-hub)
