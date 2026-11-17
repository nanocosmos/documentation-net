---
id: hub/captions
title: AI Live Captions & translations in the Builder Hub
description: Turn on AI Live Captions and translations for your own stream in the Builder Hub, go live, and download the caption files after the stream.
updated: 2026-11-17
---

AI Live Captions turn the speech in your live stream into captions in real time, in the spoken language and in any translations you choose. In the Builder Hub a guided setup takes you from choosing languages to going live, and after the stream you replay it with captions and download the caption files as VTT, SRT or TXT.

## Who can use it

| Account | What happens |
|---|---|
| Guest | Marked **Sign in** in the menu. Open the **Live Captions** demo under **Demos** to see captions on our sample stream. |
| Free account | Works. |
| Production account, AI Live Captions on | Works. |
| Production account, AI Live Captions off | The bar above the page reads *Live Captions is not on your account yet.* with **Upgrade**, which emails our sales team with your organisation filled in. The demo stays under **Demos**. |

## Before you start

- An encoder that sends RTMP (OBS, vMix, ffmpeg or hardware).
- Someone speaking in the stream, in the language you choose as the source.

## Set it up

Open **Build › Stream › Add AI Captions/Translations**. The steps open one after the other.

1. **Login.** Your Builder Hub sign-in carries over; the step is already done.
2. **Your stream.** Click **Create new stream**, or **Load your Stream** and enter its stream name. The hub preselects the stream on your Home card.
3. **Live Replay.** Leave it on to replay your stream with captions after it ends.
4. **Live Captions.**
   1. Under **Source Language**, select the language spoken in your stream.
   2. Under **Target Language**, add the translations you want. Leave it empty for captions in the spoken language only.
   3. Optionally open **Advanced options** to choose the AI engine and model.
   4. Click **Enable Live Captions**. The step then reads **Captions on** with your languages.
5. **Go Live.** Copy the **Server** and **Stream name** into your encoder and start streaming. Captions begin on their own. The page shows **Stream connected — Live Captions are active.** Open the captions player to watch, with one tab per language.
6. **Replay & download.** Stop your encoder; captions stop with it. About 1–2 minutes later, click **Watch Replay** to check the timing, and download each language under **Caption files of this run**.

To change languages later, click **Edit** on the Live Captions step, or **Turn off captions**. A change applies the next time you start (or restart) your encoder.

**See it on a sample stream**, above the setup, plays one of our recorded streams with captions in several languages.

## What you get

- Live captions in the spoken language and every translation you added, switchable by your viewers.
- A replay with captions, when Live Replay is on.
- Caption files for each language, as **VTT**, **SRT** and **TXT**. Each run on the same stream gets its own files.

## What can go wrong

| Symptom | What to do |
|---|---|
| No captions | Check that **Enable Live Captions** was clicked for this stream, and that someone speaks the source language. If you changed languages, restart your encoder. |
| No caption files yet | Files can take up to a minute or two after the stream ends. |
| No replay | Live Replay was off for the run. Turn it on before the next one. |
| No video | Check the server and stream name in your encoder. |
| *Not available with this engine* | That language isn't a translation target for the selected engine. Pick another language, or switch the engine in **Advanced options**. |

Still stuck? Click **Contact Support** on the page, or see [Get support](#/help/support).

> [!NOTE]
> **Detailed documentation:** [AI Live Captions & translations](#/exp/captions) (languages, engines, the player and availability) · [AI Live Captions API](#/exp/captions-api) (automate captions from your backend)

## Next steps

- [Go Live Workflow](#/hub/go-live-workflow): the same path without captions
- [Live replay](#/exp/replay)
- [Embed the player on your website](#/play/embed)
