---
id: studio/chroma-outputs
title: Branded outputs
description: Give each nanoStudio Chroma output its own background, overlay, tags and ABR renditions, add outputs on a live setup, and deliver each brand to its viewers.
updated: 2026-11-17
---

One green-screen ingest can feed several outputs (targets), and you can add more at any time. Each output is a separate nanoStream stream with its own look. For example, the same presenter can appear in a sports studio with a sports sponsor's logo on one output and in a news studio with a different logo on another, at the same time, from one camera.

Set up the key first (see [Tune the key](#/studio/chroma-tuning)); key, despill and EQ are shared by all outputs. Everything on this page is per output.

![Stream Information: the ingest card with the Receiving signal strip, Server and Stream Key with Copy buttons, followed by two keyed output cards, each with its background, overlay, tags and transcodes](https://docs.nanocosmos.net/assets/images/chroma-ui-stream-cards-2c63ab581911a8c828ec6929ea2c7bf6.webp "Your encoder sends only to the ingest card at the top; each keyed output card below is a separate stream with its own look.")

## What each output has

| Setting | What it does |
|---|---|
| Background | The scene the presenter is placed over |
| Overlay | An optional PNG logo or graphic on top of the result |
| Tags | Labels stored on the stream |
| Transcodes | Extra lower-bitrate renditions for Adaptive Bitrate Streaming (ABR) |

In the Chroma Setup Tuner every output has a card under **② Keyed outputs**:

| On the card | What it means |
|---|---|
| Thumbnail | A preview of the background: the image, a video frame, a **LIVE** tile for a stream background, or **BG** if it can't load |
| In preview / On air | This output is selected in the workbench. **In preview** is an outlined tag; **On air** is a solid orange tag with an orange frame around the card. |
| ▷ Preview | Selects this output in the workbench |
| ● Needs Apply | The background or overlay has changed but hasn't been applied yet |
| Output name | The output's stream name. Don't publish to it: your encoder only sends to the ingest. |
| ↗ / ✕ | Open the stream in the Dashboard / delete the output |

## Background

Each output has one background. In the **Background** field you can:

- pick an uploaded MP4, PNG or JPG from the **▾** list (videos loop)
- type a filename
- type the stream name or stream ID of another live nanoStream stream, to use live video as the background (that stream must be live)

Use the same resolution as your camera (1280×720 or 1920×1080) so the background isn't stretched or letterboxed.

### Heavy backgrounds are flagged

All outputs share one processing job, so one heavy MP4 background can affect every output. The tuner flags MP4 backgrounds by average bitrate:

| Marker | Meaning |
|---|---|
| ⚠ badge | Above 8 Mbps: it works, but re-encode it if you can |
| ✕ badge | Above 15 Mbps: re-encode it before you use it |
| ? bitrate | The bitrate couldn't be read. Click **Refresh** in Backgrounds to check again. |

Hover over a Background field set to a flagged file to see the warning. For export settings, see [Prepare MP4 backgrounds](#/studio/chroma-start#prepare-mp4-backgrounds).

## Overlay

An overlay is a PNG, usually a transparent logo, placed on top of the keyed picture.

1. Upload the PNG in **Backgrounds** (overlays and backgrounds share one uploader).
2. Choose it in the output's **Overlay** field. To turn overlays off, choose **none**.
3. Set position and size in the **Overlay** section under the key controls:

| Control | What it does |
|---|---|
| X / Y | Position in pixels from the top-left corner of the frame |
| Scale % | Size compared with the original PNG, 1–500% (100% is the original size) |
| Presets | One click to place it top-left, top-right, bottom-left, bottom-right or centre |

![Overlay position: X and Y in pixels from the top-left corner of the output frame, Scale sets the logo size, and five preset positions at the corners and centre](https://docs.nanocosmos.net/assets/images/chroma-overlay-position-light-968b15fe6c1182caf2c09b070c76a4b8.webp "X and Y are measured from the top-left corner of the output frame; Scale is relative to the original PNG.")

Positions follow the real frame: the ingest's resolution, or 1920×1080 until it's known. The **Frame** label below the presets shows which size is in use, and the presets allow for the overlay's own size so it stays inside the frame.

The Overlay section acts on the output you're previewing or have on air, and shows which PNG and target it's editing. In Live mode, position changes go to the on-air output in real time. A new **Scale** needs Apply.

> [!IMPORTANT]
> **Overlays are all or none.** An overlay only appears if every output has one. Each output can use a different PNG. When you pick an overlay for one output, the tuner fills in the others for you, and choosing **none** clears them all.

## Tags

Tags are free-text labels stored on each stream, for example `chromakey`, `sponsorA` or `studio1`. Enter them separated by commas and click **Save**. Tags update on the running stream. Use them to find and group streams in the Dashboard and the API (see [Stream tags & metadata](#/process/tags)).

## Transcodes (adaptive bitrate)

Transcodes add lower-resolution, lower-bitrate versions of an output, so viewers on weak connections still get smooth playback. The nanoStream Player switches between them automatically. More renditions mean smoother playback on poor networks, but each one is another stream to encode. See [Adaptive Bitrate Streaming & live transcoding](#/process/abr).

The **Transcodes** chips show your organisation's transcoding profiles as resolution and bitrate. A common ladder (1080p, 720p, 540p, 480p) is shown first; click **Show all** for the full list.

- **When creating streams:** tap a chip to turn that rendition on or off.
- **On a loaded setup:** renditions running on the output are ticked in orange. Tap another chip to add it to the running stream, or click **✕** on a ticked chip to remove it.

## Add or remove an output

On a loaded setup (see [Reuse an existing setup](#/studio/chroma-start#reuse-an-existing-setup)):

1. Click **+ Add output**. A new keyed target is created with the default background; the existing outputs aren't affected.
2. Set its background, overlay, tags and transcodes in its new card.
3. Click **Apply Now**.

To delete an output, click **✕** on its card. The default setup supports up to 15 outputs per ingest; ask sales if you need more.

## Apply changes to a live output

Key, despill, EQ and overlay position changes go to the running stream in real time in Live mode. A new background or overlay needs Apply: the card shows **● Needs Apply** until you click **Apply Now**. With **Stop & unlock after Apply** on (the default), the ingest restarts after Apply so the change takes effect straight away; this briefly interrupts all outputs while your encoder reconnects.

If an output still shows the old background after you apply, see [Stream not updating after Apply](#/studio/chroma-troubleshooting#stream-not-updating-after-apply).

## Watch every output at once

In the [Builder Hub](https://builder.nanocosmos.net), **Build › Multi-Brand › Watch branded outputs** plays the green-screen input and every output side by side.

1. Open **Watch branded outputs**, or click **Watch your branded outputs →** in the setup tool.
2. The player opens your most recent setup. To watch another, pick it in **Setup** (live setups are marked **· live**), or paste its ingest stream ID and click **Load**.
3. Click **Refresh** after you add an output; **Tune the key** takes you back to the setup tool.

| Tile or message | Meaning |
|---|---|
| Green screen input | Your raw ingest, as your encoder sends it |
| Brand 1, Brand 2, … | Each keyed output, with the file name of its background |
| Not live. Go live on this stream and every brand follows. | The ingest isn't receiving. Start your encoder, wait a few seconds, click **Refresh**. |
| No chroma key setup on your account yet. | Create one with **Set up chroma key**, or paste the ingest stream ID of an existing one. |
| No branded outputs found for this stream. Is it the ingest of a chroma key setup? | You loaded a stream without chroma outputs. Paste the ingest's ID instead. |

If your organisation uses secure playback, the player creates a playback token for every tile itself.

## Deliver outputs to viewers

Each output is a regular nanoStream stream, so you deliver it like any other stream. Usually each operator or partner gets exactly one output.

- **One brand per page and player.** Play the brand's stream (with its ABR renditions) in its own [nanoStream Player](#/player/overview):

```js
const player = new NanoPlayer('playerDiv');
player.setup({
  source: {
    group: {
      id: '<BRAND_STREAM_ID>',   // the output's stream ID or stream group ID
      startQuality: 'medium'
    }
  },
  playback: { autoplay: true, automute: true }
});
```

- **Never put two brands into one player's `source.entries`.** Entries are qualities of one stream that the player switches between, so brand 2 would appear as a "quality" of brand 1.
- **Monitoring view:** to watch all outputs (an operator view, not a viewer page), use one independent player per stream, ingest plus each brand, side by side. See [Multi-Player](#/exp/multi-player).
- **Secure each brand separately.** With secure playback on, give each brand its own [playback token](#/protect/tokens) scoped to its stream (`source.group.security.jwtoken`), so you can revoke one operator's access without affecting the others. Add IP, referrer or geo rules per stream with [nanoStream Guardian](#/protect/guardian).

## Next steps

- [nanoStudio Chroma API](#/studio/chroma-api): add and remove brands from your own code
- [Embed the player](#/play/embed)
- [Troubleshooting nanoStudio Chroma](#/studio/chroma-troubleshooting)

> [!TIP]
> **Try it in the Builder Hub:** **Build › Multi-Brand › Watch branded outputs** shows every brand of your setup side by side. See the [Builder Hub guide](#/hub/chroma). [Start for Free](https://builder.nanocosmos.net)
