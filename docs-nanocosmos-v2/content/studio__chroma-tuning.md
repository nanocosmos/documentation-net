---
id: studio/chroma-tuning
title: Tune the key
description: What every nanoStudio Chroma key control does, typical values, and how to push tuned settings to the live stream without interrupting it.
updated: 2026-11-17
---

A good key removes all of the screen, keeps all of the presenter, and leaves clean edges with no coloured fringe. This page explains each control in the Chroma Setup Tuner and how to get your settings onto the live stream.

> [!TIP]
> **Fastest route to a good key:** load a representative frame, click **Autotune**, then adjust **Similarity** and **Blend** in small steps. Most setups need only these three actions.

The controls are applied in this order, from the raw camera frame to the finished output: key colour → similarity → blend → despill → EQ → overlay.

![The order the controls are applied: camera frame, key colour, similarity, blend, despill, EQ, overlay, output](https://docs.nanocosmos.net/assets/images/chroma-control-order-light-a9fe1db83485c976d69d1e5121eed77f.webp "Each control works on the result of the one before it, so tune them from left to right.")

## Preview vs Live

Above the preview there's a **Preview | Live** switch and a row of source tabs: **Ingest**, then one tab per target, labelled with its number and background (for example **1 · studio_casino_1080**).

| Mode | Clicking a source tab… | Tally |
|---|---|---|
| Preview | shows that source in a local preview, so you can experiment without touching the live stream | Blue |
| Live | puts that source on air. Key changes apply to all outputs in real time; you watch them on the on-air output. | Orange |

![The workbench in Live mode: the orange Live switch, target 1 selected as the on-air source with an orange tab, and an orange frame around the keyed player](https://docs.nanocosmos.net/assets/images/chroma-ui-workbench-live-99efaa253e9039b1c4e90f782d9cd69d.webp "Orange means on air: in Live mode your key changes reach every output in real time.")

### Preview sources

- **FG** (foreground) is your green-screen picture. It uses the ingest stream by default. You can also upload a still frame or enter another stream ID.
- **BG** (background) can be an uploaded asset or a live stream name.
- **Use Live Frame** takes a snapshot of the on-air player, so Autotune and the preview match the real stream.

## Key colour

The colour to remove. Choose **Green** or **Blue**, enter a **Custom Color** (hex or RGB), or use **Pick Color** to sample the real screen colour from the frame.

Don't assume your screen is pure `#00FF00`. Lighting and camera settings change the real colour, and sampling it (or running Autotune) gives a cleaner key.

## Autotune

Autotune analyses the foreground frame and:

- detects whether you're using a green or a blue screen
- sets the key colour from the screen pixels
- tests Similarity and Blend combinations and picks the best one
- applies the matching despill preset

Always check the result against your picture, especially hair and hands, and fine-tune if needed.

## Similarity and Blend

| Control | What it does | Too low | Too high |
|---|---|---|---|
| Similarity | How much of the colour range around the key colour is removed | Patches of screen stay visible | Holes appear in the presenter; hair and fingers are lost |
| Blend | How softly the edge fades between presenter and background | Hard, jagged edges | A see-through halo around the presenter |

The tuner starts at Similarity 0.25 and Blend 0.10. Autotune usually lands much lower, around 0.03–0.12 Similarity and 0.02–0.06 Blend. Change values in small steps of about 0.005–0.01.

## Despill

Light from the screen reflects onto the presenter and leaves a green or blue tint on skin, hair and edges. This is called spill. Despill removes it after the key is made.

Turn **Despill** on with its switch, then set:

| Control | What it does |
|---|---|
| Type | **Green** or **Blue**, matching your screen |
| Mix | How strongly spill is removed. Default 0.50. |
| Green kit / Blue kit | One-click presets that set the type, Mix and the advanced values (Mix 0.85 for green, 0.75 for blue) |

If skin starts to look pink or magenta, despill is too strong: lower **Mix**.

**Advanced despill controls** (Expand, Red, Green, Blue, Brightness and Alpha) fine-tune the result. Start with a kit, then adjust them if you need to.

## EQ

The EQ adjusts the presenter's picture after keying, so it matches the new background. Turn it on with the **EQ Filter** switch.

| Control | Default | Use it when… |
|---|---|---|
| Brightness | 0 (range −1 to 1) | The presenter looks darker or brighter than the background |
| Contrast | 1 | The presenter looks flat or washed out |
| Saturation | 1 (0 = greyscale) | Colours look dull after keying, or you want a stylised look |
| Gamma | 1 (range 0.1–10) | You want to adjust the midtones without changing pure black or white |

Hover over, click or tap the ⓘ icon next to any control, or move to it with the keyboard, for a short explanation.

Overlay position and size are set per output; see [Branded outputs](#/studio/chroma-outputs#overlay).

## Push your settings to the live stream

1. Switch to **Live** and click the target you want to check, so it's on air.
2. Adjust the controls. Changes go to the running stream in real time; the status line tells you they're applied to the running process but not saved yet.
3. Click **Apply Now** to save them to the stream, so they're kept when the stream restarts.

| Option | What it does |
|---|---|
| Apply Now | Saves the current settings to the stream, together with any new backgrounds and overlays. In Preview mode the same button reads **Apply to Stream**. |
| Reset Defaults | Returns all controls to their starting values |
| Stop & unlock after Apply | On by default. Restarts the ingest after Apply, so the saved configuration, including new backgrounds and overlays, takes effect straight away. |
| Stop / Unlock / Bounce | Manual ingest controls. **Bounce** does Stop and Unlock in one click. |

Key, despill and EQ settings are shared by all outputs, so you tune once. Put each output on air to check its background and overlay. Switching between sources doesn't restart the stream.

> [!WARNING]
> **Stop & unlock after Apply** and **Bounce** briefly interrupt the ingest while your encoder reconnects. Tuning in Live mode doesn't need them, because key, despill, EQ and overlay position changes apply without a restart. If you only want to save tuned values during a show, turn the toggle off before you click **Apply Now**. Keep your encoder's automatic reconnect on (in OBS: **Settings → Advanced → Automatically Reconnect**).

## Check your key

Before you go live:

1. Have the presenter move: wave their arms, turn their head and walk. The key should hold during motion.
2. Look at the edges against a bright, contrasting background (red, magenta or yellow). Problems that hide against dark backgrounds become obvious.
3. Look for clean edges, no colour tint on the presenter, and no leftover screen colour in the background.

If you see holes, spill, a halo or rough edges, see [Troubleshooting nanoStudio Chroma](#/studio/chroma-troubleshooting#key-quality).

> [!TIP]
> **Try it in the Builder Hub:** tune the key on our green-screen stream with **Chroma key with sample content**, then on your own with **Set up chroma key**. See the [Builder Hub guide](#/hub/chroma). [Start for Free](https://builder.nanocosmos.net)

## Next steps

- [Branded outputs](#/studio/chroma-outputs): backgrounds, overlays, tags and renditions per output
- [nanoStudio Chroma API](#/studio/chroma-api): tune the running key from your own code
- [Troubleshooting nanoStudio Chroma](#/studio/chroma-troubleshooting)
