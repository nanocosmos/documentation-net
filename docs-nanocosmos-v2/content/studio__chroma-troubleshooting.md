---
id: studio/chroma-troubleshooting
title: Troubleshooting nanoStudio Chroma
description: Fix common nanoStudio Chroma problems - poor key quality, black outputs, outputs not updating after Apply, rejected backgrounds - plus answers to frequent questions.
updated: 2026-11-17
---

Most nanoStudio Chroma problems fall into three groups: the key itself, the ingest not arriving, and changes not reaching the running stream. Find your symptom below. Because every output is a regular nanoStream stream, general playback fixes from [Troubleshooting](#/help/troubleshooting) apply too.

## Key quality

![Examples of a good key (clean edges, no spill, consistent background, natural look) and of common problems (colour spill, holes, uneven background, rough edges)](https://docs.nanocosmos.net/assets/images/chroma-good-vs-bad-key-f5a544e79773209cf2169494d9d62bdf.jpg "Compare your output with these examples to find the matching row in the table below.")

| What you see | Likely cause | Fix |
|---|---|---|
| Patches of green or blue stay in the background | Similarity is too low | Raise **Similarity** in small steps (about 0.005–0.01). Check that the key colour matches the real screen (use **Pick Color** or **Autotune**). Check the screen lighting. |
| Holes or see-through areas in the presenter | Similarity is too high, so skin or clothing matches the key colour | Lower **Similarity** step by step. Make sure the presenter isn't wearing anything in the key colour. |
| Jagged, hard edges | Blend is too low | Raise **Blend** slightly. |
| A see-through halo around the presenter | Blend is too high | Lower **Blend** in small steps. |
| Green or blue tint on skin, hair and edges | Spill: screen light reflecting onto the presenter | Turn on **Despill**, set the type to match the screen and raise **Mix**, or start from **Green kit** / **Blue kit**. On set, move the presenter further from the screen and add a rim light. |
| Skin looks pink or magenta | Despill is too strong | Lower **Mix** in small steps. A little green on the edges looks better than magenta skin. |
| Edges flicker during movement | Similarity sits right at the border, so edge pixels switch between visible and removed | Move **Similarity** clearly up or down, and raise **Blend** slightly. |

For what each control does, see [Tune the key](#/studio/chroma-tuning).

## Player shows a black screen

1. Look at the signal strip on the ingest card. **Waiting for signal** (the card lights up orange) means nothing is arriving: check that your encoder uses the **Server** and **Stream Key** from the ingest card. **Where do I publish? →** takes you there.
2. Check the server in your encoder. It must be `rtmp://bintu-studio.nanocosmos.de/live`. Another RTMP server can accept your stream without starting the chroma key, so the outputs stay black even though the ingest is live.
3. Make sure your encoder publishes to the ingest, not to an output. An output's **Output name** isn't a publish target.
4. Check that playback isn't paused (click **Start playback**).
5. In **Live**, click **Ingest**. If the raw feed doesn't play, the problem is the encoder or the ingest, not the chroma key. See [RTMP ingest & encoder settings](#/ingest/encoders).

In the Builder Hub's **Watch branded outputs**, tiles read **Not live** until the ingest receives. Start your encoder, wait a few seconds and click **Refresh**.

## Stream not updating after Apply

**What you see:** you clicked **Apply Now**, but the live output still shows the old background, overlay or settings.

**Why:** a running ingest can keep its previous configuration until it restarts.

**Fix:**

1. Check the output's card. **● Needs Apply** means the change hasn't been saved yet. Apply saves the key settings and every output's background and overlay, whichever output is on air.
2. Check that **Stop & unlock after Apply** is on (it is by default), then apply again. Or click **Bounce**.
3. If the output still doesn't update, stop and restart the broadcast in your encoder.

Stop & unlock and Bounce restart the ingest and briefly interrupt the stream. Key, despill, EQ and overlay position changes don't need a restart: in Live mode they apply in real time.

If you work with the API, a `PATCH /stream/{id}/filter` change is live but not saved. Save it with `PUT /stream/{id}/options`; see [nanoStudio Chroma API](#/studio/chroma-api).

## All outputs went offline or stutter after a background change

A background with a very high bitrate can overload the processing job that renders all your outputs.

1. Check whether the background has a **⚠** or **✕** badge in **Backgrounds** or in the background picker.
2. Switch that output back to a lighter background and apply.
3. Re-encode the heavy file as H.264 at 3–5 Mbps (no more than 8 Mbps), at 720p or 1080p, then upload and apply it again. See [Prepare MP4 backgrounds](#/studio/chroma-start#prepare-mp4-backgrounds).

## FAQ

### My output shows the wrong background. How do I change it?

1. Upload the correct file in **Backgrounds** (MP4, PNG or JPG, at your camera's resolution).
2. In **Stream Setup**, load your setup if it isn't open, and choose the new file in that output's **Background** field. Each output has its own background, so change the right one.
3. Click **Apply Now**. If the old background still shows, see [Stream not updating after Apply](#stream-not-updating-after-apply).

### My background looks stretched, zoomed or has black bars

The background's resolution or aspect ratio doesn't match your camera. Export it at the same size as your source (1920×1080 or 1280×720, 16:9), upload it again and re-apply.

### My MP4 background was rejected, or shows a ⚠ warning

The uploader checks each MP4's average bitrate. Files above 8 Mbps get a ⚠ warning, and files above 15 Mbps are rejected. Re-encode as H.264 at 3–5 Mbps (no more than 8 Mbps), at 720p or 1080p, and upload again.

### I uploaded a file but it isn't in the background list

- **Format:** only MP4, PNG and JPG are accepted. MOV, MKV and GIF won't appear.
- **Bitrate:** MP4s above 15 Mbps are rejected and not uploaded.
- **Refresh:** click **Refresh** in the file list, or reopen the dropdown.
- **Upload finished:** the file must be listed in **Backgrounds**, with its size, before you can assign it.

### My overlay doesn't appear on one output

Overlays are all or none: every output needs an overlay for overlays to appear, but each output can use a different PNG. See [Branded outputs](#/studio/chroma-outputs#overlay).

### Can each output have a different background or logo?

Yes. Each output has its own background, overlay, tags and transcodes.

### What format and resolution should backgrounds be?

- Moving backgrounds: MP4, ideally a short seamless loop at about 3–5 Mbps
- Stills: PNG or JPG
- Overlays: PNG with transparency
- Resolution: the same as your camera, 1920×1080 or 1280×720 (16:9)

### Can I use a live stream as a background?

Yes. Type the stream name or stream ID of another nanoStream stream in the **Background** field. That stream must be live.

### Can I reuse a setup instead of configuring everything again?

Yes. In **Stream Setup**, choose **Reuse existing setup**, paste the ingest stream ID (or its Dashboard URL) and click **Load Existing Setup**. See [Reuse an existing setup](#/studio/chroma-start#reuse-an-existing-setup).

### The Builder Hub says nanoStudio is not on my account

On a production account without nanoStudio, the Multi-Brand tools carry an **off** tag and the pages show **nanoStudio is not on your account yet.** Click **Upgrade** to email sales, or write to [sales@nanocosmos.net](mailto:sales@nanocosmos.net).

### How do I know my key is good enough to go live?

Look for clean edges, no colour tint on the presenter, no leftover screen colour and a natural look. Have the presenter move around, and check the edges against a bright, contrasting background. See [Check your key](#/studio/chroma-tuning#check-your-key).

## Still stuck?

[Get support](#/help/support) or open a ticket at https://www.nanocosmos.net/support. Include your ingest stream ID, which output is affected, the background file name you expect, and a screenshot of the problem.

> [!TIP]
> **Try it in the Builder Hub:** **Watch branded outputs** shows your green-screen input and every branded output side by side. See the [Builder Hub guide](#/hub/chroma). [Start for Free](https://builder.nanocosmos.net)

## Next steps

- [nanoStudio Chroma: getting started](#/studio/chroma-start)
- [Tune the key](#/studio/chroma-tuning)
- [Branded outputs](#/studio/chroma-outputs)
