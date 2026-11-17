---
id: hub/chroma
title: nanoStudio Chroma in the Builder Hub
description: Key your green-screen stream into branded outputs with Set up chroma key, watch every output with Watch branded outputs, or try it on our sample content.
updated: 2026-11-17
---

nanoStudio Chroma keys one green-screen stream in the cloud and sends a branded stream out for every brand, each with its own background and logo. In the Builder Hub it sits under **Build › Multi-Brand**: **Set up chroma key** creates the streams and tunes the key against a live composite, and **Watch branded outputs** plays your input and every output side by side.

## Who can use it

| You are | What you get |
|---|---|
| Guest | Both tools are marked **Sign in**. **Chroma key with sample content** and the **Multi-Branding** demos under **Demos › Multi-Brand** work without an account. |
| Free account | Both tools on your own streams. A free account includes nanoStudio. |
| Existing customer | Both tools on your own streams. If nanoStudio isn't on your account, the bar reads *nanoStudio is not on your account yet.* with **Upgrade**. |

## Before you start

| You need | Details |
|---|---|
| Green or blue screen | Evenly lit |
| Encoder | OBS, vMix, ffmpeg or a hardware encoder that sends RTMP |
| Backgrounds | MP4, PNG or JPG at your camera's resolution (1280×720 or 1920×1080) |

## Set up chroma key

1. Sign in at [builder.nanocosmos.net](https://builder.nanocosmos.net) and choose **Build › Multi-Brand › Set up chroma key**.
2. The setup tool opens as a guided setup with four steps: **Sign in**, **Backgrounds**, **Streams** and **Tune & apply**. Your hub sign-in carries over, so **Sign in** is already done.
3. **Backgrounds:** upload a background for each brand.
4. **Streams:** set the number of outputs (**Targets**), pick a background per output, and click **Create Chroma Key Streams**.
5. Point your encoder at the ingest. The server is always `rtmp://bintu-studio.nanocosmos.de/live`; copy the **Stream Key** from the ingest card. Publishing to it starts the key.
6. **Tune & apply:** set key colour, similarity, blend and despill against the composite, click **Apply to Stream**, then switch to Live. In Live mode your changes reach the running outputs straight away.
7. Click **Watch your branded outputs →** above the tool to check the result.

<!-- VERIFY: the hub's page line for Set up chroma key reads "Add your API key, key your green-screen stream and push every branded output live", while studio/chroma-start and the old hub docs say the hub sign-in carries over. Confirm whether an API key is still asked for inside the hub. -->

## Watch branded outputs

1. Choose **Build › Multi-Brand › Watch branded outputs**.
2. The player opens your most recent setup: the **Green screen input** first, then one tile per output (**Brand 1**, **Brand 2**, …).
3. To watch another setup, pick it in **Setup** (live ones are marked **· live**), or paste its ingest stream ID and click **Load**.
4. Click **Refresh** after you add an output. **Tune the key** takes you back to the setup tool.

With secure playback on, the player creates a playback token for every tile itself.

## Try it on sample content

- **See it with our sample green screen** on Set up chroma key (or **Demos › Multi-Brand › Chroma key with sample content**) opens the tuner on our demo stream. **Apply to Stream** there only changes our demo outputs, never your account.
- **See it with a sample casino table** on Watch branded outputs opens **Multi-Branding for Live Dealers**. See [Demos](#/hub/demos).

## What you get

One ingest stream and one stream per brand. Each output is a normal nanoStream stream that you deliver to its operator or page like any other stream.

## What can go wrong

| Message | What to do |
|---|---|
| *Not live. Go live on this stream and every brand follows.* | Your encoder isn't sending to the ingest. Start it, wait a few seconds, click **Refresh**. |
| *Not live. Starts once the input is live.* | The output follows the input. Get the input live first. |
| *No chroma key setup on your account yet.* | Create one with **Set up chroma key**, or paste the ingest stream ID of an existing one. |
| *No branded outputs found for this stream. Is it the ingest of a chroma key setup?* | You loaded a stream without outputs. Paste the ingest stream's ID instead. |
| *nanoStudio is not on your account yet.* | Click **Upgrade** to ask our sales team for an offer. |

> [!NOTE]
> **Detailed documentation:** [nanoStudio Chroma: getting started](#/studio/chroma-start) walks through every setup step, [Tune the key](#/studio/chroma-tuning) explains every control, [Branded outputs](#/studio/chroma-outputs) covers backgrounds, overlays and delivery, and [Troubleshooting nanoStudio Chroma](#/studio/chroma-troubleshooting) has fixes for common problems.

## Next steps

- [nanoStudio overview](#/studio/overview)
- [nanoStudio Chroma API](#/studio/chroma-api)
- [Builder Hub overview](#/tools/builder-hub)
