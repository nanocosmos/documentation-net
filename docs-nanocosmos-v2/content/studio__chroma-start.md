---
id: studio/chroma-start
title: "nanoStudio Chroma: getting started"
description: Set up nanoStudio Chroma in the Builder Hub or with the API, from sign-in and backgrounds to your encoder, the first tuned key and branded outputs on air.
updated: 2026-11-17
---

nanoStudio Chroma removes the green or blue screen behind your presenter and places them over a new background, in the cloud. You send one green-screen stream, and nanocosmos delivers one or more finished, branded streams to your viewers in real time. This page takes you through the whole setup, in the Builder Hub, in the standalone Chroma Setup Tuner or with the API.

## How it works

Each chroma setup has one ingest stream and one or more target streams (outputs).

| Stream | What it is |
|---|---|
| Ingest | The raw green-screen feed. Your encoder (OBS, vMix, ffmpeg, a hardware encoder) sends to this stream. |
| Target (output) | A keyed, branded stream. The presenter is cut out of the ingest and placed over this target's background, with an optional logo on top. Viewers watch targets. |

Each target has its own background, overlay, tags and ABR renditions, so one camera can produce several differently branded shows at the same time. Every ingest and target is a regular nanoStream stream: it shows up in the Dashboard and plays in the [nanoStream Player](#/player/overview). A finished setup is one ingest stream plus one stream per brand, and you deliver each output to its operator or page like any other stream.

## Before you start

| You need | Details |
|---|---|
| nanocosmos account with nanoStudio | A free account includes it. See [nanoStudio overview](#/studio/overview#get-access). |
| Credentials | An API key from the [nanoStream Dashboard](https://dashboard.nanostream.cloud), or your Dashboard email and password. In the Builder Hub you're signed in already. |
| Green or blue screen | Evenly lit |
| Encoder | OBS, vMix, ffmpeg or a hardware encoder that can send RTMP. See [RTMP ingest & encoder settings](#/ingest/encoders). |
| Backgrounds | MP4 video, PNG or JPG at the same resolution as your camera (1280×720 or 1920×1080) |
| Browser | A current version of Chrome, Firefox, Edge or Safari |

## Set it up

There is no Dashboard setting for nanoStudio Chroma; use the Builder Hub (the same setup tool also runs as a standalone page) or the API.

:::tabs
@tab Builder Hub
**Who can use it:** free account or existing customer. A free account includes nanoStudio. As a guest, both Multi-Brand tools are marked **Sign in**, but **Chroma key with sample content** and the **Multi-Branding** demos under **Demos › Multi-Brand** work without an account. If nanoStudio isn't on your production account, the bar reads *nanoStudio is not on your account yet.* with **Upgrade**.

**Set up chroma key:**

1. Sign in at [builder.nanocosmos.net](https://builder.nanocosmos.net) and choose **Build › Multi-Brand › Set up chroma key**.
2. The setup tool opens as the guided setup with four steps: **Sign in**, **Backgrounds**, **Streams** and **Tune & apply**. Your hub sign-in carries over, so **Sign in** is already done.
3. **Backgrounds:** upload a background for each brand ([Step 2](#step-2-upload-backgrounds-and-overlays) below).
4. **Streams:** set the number of outputs (**Targets**), pick a background per output, and click **Create Chroma Key Streams** ([Step 3](#step-3-create-your-streams)).
5. Point your encoder at the ingest: the server is always `rtmp://bintu-studio.nanocosmos.de/live`, with the **Stream Key** from the ingest card ([Step 4](#step-4-connect-your-encoder)). Publishing to it starts the key.
6. **Tune & apply:** set key colour, similarity, blend and despill against the composite, click **Apply to Stream**, then switch to Live ([Steps 5 and 6](#step-5-tune-the-key)). In Live mode your changes reach the running outputs straight away.
7. Click **Watch your branded outputs →** above the tool to check the result.

<!-- VERIFY: the hub's page line for Set up chroma key reads "Add your API key, key your green-screen stream and push every branded output live", while this page and the old hub docs say the hub sign-in carries over. Confirm whether an API key is still asked for inside the hub. -->

**Watch branded outputs:**

1. Choose **Build › Multi-Brand › Watch branded outputs**.
2. The player opens your most recent setup: the **Green screen input** first, then one tile per output (**Brand 1**, **Brand 2**, …).
3. To watch another setup, pick it in **Setup** (live ones are marked **· live**), or paste its ingest stream ID and click **Load**.
4. Click **Refresh** after you add an output. **Tune the key** takes you back to the setup tool.

With secure playback on, the player creates a playback token for every tile itself.

**Try it on sample content:**

- **See it with our sample green screen** on Set up chroma key (or **Demos › Multi-Brand › Chroma key with sample content**) opens the tuner on our demo stream. **Apply to Stream** there only changes our demo outputs, never your account.
- **See it with a sample casino table** on Watch branded outputs opens **Multi-Branding for Live Dealers**. See [Builder Hub demos](#/hub/demos).

**Standalone:** the same tool runs outside the hub as the Chroma Setup Tuner at https://chromakey.nanocosmos.net/chroma-setup-tuner.html, or as the [guided setup](https://chromakey.nanocosmos.net/chroma-setup-tuner-steps.html). There you sign in yourself ([Step 1](#step-1-sign-in)).
@tab API
**Who can use it:** anyone with an organisation API key (or access token) whose role can write. Keep the key on your server.

Every step of the setup tool is a REST call. The minimal start creates the ingest stream:

```bash
curl -X POST "https://bintu.nanocosmos.de/stream" \
  -H "x-bintu-apikey: $BINTU_API_KEY" \
  -H "content-type: application/json" \
  -d '{"tags":["ingestStream","multichroma","chroma"]}'
```

1. Create the ingest stream (above) and keep its `id` and `ingest.rtmp.streamname`.
2. Create one stream per brand with `POST /stream`, with its own ABR renditions.
3. Upload backgrounds and overlays to `https://studio-api.nanostream.cloud/upload/chromakey/{ORG_HASH}`.
4. Switch the key on with `POST /stream/{INGEST_STREAM_ID}/options` (`name: chroma_key`, one entry per target).
5. Publish your encoder to `rtmp://bintu-studio.nanocosmos.de/live` with the ingest's stream key, tune live with `PATCH /stream/{INGEST_STREAM_ID}/filter`, and save with `PUT /stream/{INGEST_STREAM_ID}/options`.

The full reference, with every request body, the `chroma_key` options and errors, is the [nanoStudio Chroma API](#/studio/chroma-api).
:::

## The setup tool, step by step

The steps below describe the setup tool itself, in the Builder Hub and on the standalone page. The guided setup shows four numbered steps: **Sign in**, **Backgrounds**, **Streams** and **Tune & apply**. Each step unlocks when the one before it is done, then collapses to a one-line summary with a tick; **Change** reopens it. Inside each step you use the same controls as on the standard page, so the steps below apply to both.

![The five steps of a chroma setup: sign in, upload backgrounds and logos, create the ingest and targets, tune with Autotune and the sliders, go live with Apply to Stream](https://docs.nanocosmos.net/assets/images/chroma-steps-light-8e810dd65115b5cbf411b6ecbc94e8c9.webp "Every chroma setup follows the same five steps, in the Builder Hub and on the standalone page.")

![The guided setup: Sign in, Backgrounds and Streams done with a tick and a one-line summary each, and Tune & apply open with its Preview tuning and Live Apply phases](https://docs.nanocosmos.net/assets/images/chroma-ui-steps-journey-6f9579abf37d7d3fee6a7fbccc5dd48b.webp "Finished steps collapse to a summary; Change reopens them.")

## Step 1: Sign in

In the Builder Hub this step is already done. On the standalone page:

1. Open the Chroma Setup Tuner.
2. Sign in with one of these:
   - **API Key**: paste your API key from the Dashboard.
   - **Email & Password**: use your Dashboard login.
3. Click **Authenticate**. Your **Org Hash** appears and the rest of the tool unlocks.

After sign-in the panel collapses to a summary showing your sign-in status and Org Hash.

## Step 2: Upload backgrounds and overlays

Open **Backgrounds** and drag your files into the uploader, or click to choose them.

- **Backgrounds:** MP4 (loops automatically), PNG or JPG.
- **Overlays:** transparent PNG logos or graphics, uploaded in the same place.

Files are stored for your organisation and appear in every output's Background and Overlay pickers. Click a file to preview it. In the guided setup this step is optional: click **Continue** when your files are uploaded, or **Skip** if they already are.

### Prepare MP4 backgrounds

All outputs of a chroma setup are rendered by one processing job. One background that is too heavy can slow that job down and take **every** output offline, not just the one using it. Export video backgrounds like this:

| Setting | Recommended |
|---|---|
| Codec | H.264 in an MP4 file |
| Resolution | The same as your camera: 1280×720 or 1920×1080 (16:9) |
| Bitrate | 3–5 Mbps, and no more than 8 Mbps |
| Length | A short, seamless loop |

The uploader measures each MP4's average bitrate (file size ÷ duration) and shows it next to the file:

| Average bitrate | What happens |
|---|---|
| Up to 8 Mbps | Uploaded normally |
| Above 8 Mbps | ⚠ Uploaded with a warning. It works, but adds load for every output. Re-encode it if you can. |
| Above 15 Mbps | ✕ Rejected. Re-encode it as H.264 at 8 Mbps or less, at 720p or 1080p, and try again. |

Files you uploaded earlier are checked too. If a file's details can't be read it shows **? bitrate**; click **Refresh** to check again.

## Step 3: Create your streams

Open **Stream Setup** and choose **Create new streams** (or **Reuse existing setup** for a show you've set up before, see [Reuse an existing setup](#reuse-an-existing-setup)).

1. Set **Targets** to the number of outputs you need. Each output gets its own row. Optionally add **Ingest tags**, or turn on **Add timecode** to add timecode metadata to the new streams.
2. For each row, choose a **Background**. Required fields are outlined in orange until you fill them. Pick an uploaded file, type a filename or URL, or enter the stream name or stream ID of another live stream to use it as the background.
3. Optionally choose an **Overlay** PNG, add **Tags** (for example `sponsorA, studio1`), and tap the **Transcodes** you want for adaptive bitrate playback.
4. Click **Create Chroma Key Streams**.

![The Create new streams table with three targets, each with a background, tags, an overlay and selected transcodes, and the Create Chroma Key Streams button](https://docs.nanocosmos.net/assets/images/chroma-ui-create-streams-d4c0e541f86edaa2e9cb8706acfe3c9b.webp "One row per output: each target gets its own background, overlay, tags and renditions.")

The tuner creates the ingest and all targets and lists them under **Stream Information**:

- **① Point your encoder here** (the ingest card) shows the **Server** and **Stream Key**, each with a **Copy** button. **Copy full URL** copies both as `server/key` for single-field encoders such as ffmpeg, vMix and Larix.
- **② Keyed outputs** has one card per target. A target's **Output name** is not a publish target: your encoder only ever sends to the ingest.

The server for a chroma ingest is always:

```text
rtmp://bintu-studio.nanocosmos.de/live
```

> [!IMPORTANT]
> Publishing to this server is what starts the chroma key. If your encoder sends the same stream key to another RTMP server (for example one copied from the Dashboard or an older setup), the stream can arrive but the key doesn't start, and your outputs stay black.

<!-- VERIFY: The Chroma docs only describe RTMP ingest to bintu-studio; an older onboarding note mentions RTMP/SRT. Confirm whether SRT ingest into a chroma setup is supported before documenting it. -->

## Step 4: Connect your encoder

1. Enter the **Server** and **Stream Key** from the ingest card in your encoder and start streaming. In OBS: **Settings → Stream → Service: Custom…**.
2. Turn on your encoder's automatic reconnect (in OBS: **Settings → Advanced → Automatically Reconnect**). Applying settings can restart the ingest briefly.
3. Watch the signal strip under the ingest card's header. It checks the ingest every 5 seconds:

| Strip | Meaning |
|---|---|
| **Receiving** (blue, moving bars) | Your encoder is publishing to the ingest. |
| **Waiting for signal** (orange, pulsing) | Nothing is arriving yet and the whole card lights up orange. Check the Server and Stream Key in your encoder. |
| **Status unknown** (grey) | The check failed. It keeps retrying. |

4. Above the preview, switch from **Preview** to **Live** and click **Ingest** to see your raw green-screen feed.

If the player says the stream isn't live, click **Where do I publish? →** to jump back to the ingest card.

## Step 5: Tune the key

The **Live composite** workbench shows a preview on the left and the key controls on the right.

1. Switch to **Preview**.
2. Load a foreground frame. Once the ingest is receiving, Preview loads it automatically. If it doesn't, click **▶ Ingest** next to **FG**. You can also click **↑ Upload** for a still frame or video file, or **Use Live Frame** to snapshot the on-air player.
3. Click **Autotune**. It detects green or blue, sets the key colour, picks Similarity and Blend values and applies a matching despill preset.
4. Check the result, especially hair and hands, and fine-tune the sliders if needed.

For what each control does, see [Tune the key](#/studio/chroma-tuning).

## Step 6: Go live

1. Switch to **Live**.
2. Click a target tab (labelled with its number and background, for example **1 · studio_casino_1080**) to put it on air. The orange tally shows which output is on air. Switching sources only changes the player; it doesn't restart the stream.
3. Adjust the controls if needed. In Live mode key colour, similarity, blend, despill, EQ and overlay position go to the running stream straight away, without a restart. The status line tells you the change is applied but not saved yet.
4. Click **Apply Now** to save your settings to the stream, so they're kept when the stream restarts. New backgrounds and overlays also need Apply: an output card shows **● Needs Apply** until you do.
5. Put the next target on air and check its background and overlay. Key settings are shared by all outputs, so you tune only once.

**Stop & unlock after Apply** is on by default: after every Apply the tuner stops and unlocks the ingest, so the stream restarts with the saved configuration and new backgrounds and overlays take effect straight away. Each restart briefly interrupts the stream while your encoder reconnects. **Bounce** does the same once, when you click it.

> [!TIP]
> The sequence to remember: **tune in Preview → Apply to Stream → switch to Live.** The button reads **Apply to Stream** in Preview and **Apply Now** in Live.

**Player ↗** opens the outputs in a standalone player, and **Multiplayer ↗** shows the ingest and all targets side by side. In the Builder Hub, **Watch your branded outputs →** opens the Branded outputs player.

Your chroma configuration is saved with the ingest stream. You can close the tuner while you're live and reopen the setup any time.

## Reuse an existing setup

Use this to reopen a setup and change it, for example to swap a background or a logo.

1. In **Stream Setup**, choose **Reuse existing setup**.
2. Paste the ingest stream ID or its Dashboard URL. The ID is the UUID at the end of `dashboard.nanostream.cloud/stream/…`.
3. Click **Load Existing Setup**.

The tuner restores the key settings, targets, backgrounds, overlays, tags and renditions. On a loaded setup you can change a target's background, overlay and tags while it's live, add renditions, and click **+ Add output** to add a target without touching the others.

To hand a setup to someone else, click **Copy setup link** on the ingest card. The link never contains your API key; the setup loads as soon as the other person signs in. To open a setup straight on the Live player, add `&mode=live`:

```text
https://chromakey.nanocosmos.net/chroma-setup-tuner.html?stream=<INGEST_STREAM_ID>&mode=live
```

## Share your outputs

Each target is a normal nanoStream stream. Play it with the nanoStream Player, embed it with the Dashboard code snippets, and protect it with playback tokens, the same as any other stream. See [Branded outputs](#/studio/chroma-outputs#deliver-outputs-to-viewers).

## What can go wrong

These messages appear in the Builder Hub's Multi-Brand tools. For key and output problems, see [Troubleshooting nanoStudio Chroma](#/studio/chroma-troubleshooting).

| Message | What to do |
|---|---|
| *Not live. Go live on this stream and every brand follows.* | Your encoder isn't sending to the ingest. Start it, wait a few seconds, click **Refresh**. |
| *Not live. Starts once the input is live.* | The output follows the input. Get the input live first. |
| *No chroma key setup on your account yet.* | Create one with **Set up chroma key**, or paste the ingest stream ID of an existing one. |
| *No branded outputs found for this stream. Is it the ingest of a chroma key setup?* | You loaded a stream without outputs. Paste the ingest stream's ID instead. |
| *nanoStudio is not on your account yet.* | Click **Upgrade** to ask our sales team for an offer. |

## Next steps

- [Tune the key](#/studio/chroma-tuning): what every control does
- [Branded outputs](#/studio/chroma-outputs): backgrounds, overlays, tags and renditions per output
- [nanoStudio Chroma API](#/studio/chroma-api): the whole setup as API calls
- [Troubleshooting nanoStudio Chroma](#/studio/chroma-troubleshooting)

> [!TIP]
> **Try it in the Builder Hub:** **Build › Multi-Brand › Set up chroma key** runs this whole setup with your hub sign-in. [Start for Free](https://builder.nanocosmos.net)
