---
id: exp/captions
title: AI Live Captions & translations
description: Add real-time captions and translations to your live streams, show them in the player, and download transcripts after the stream.
updated: 2026-11-17
---

AI Live Captions turn the speech in your live stream into text in real time, in the spoken language and in as many translations as you choose. Viewers switch between caption languages in the player, and after the stream you download the captions as VTT, SRT or TXT files.

Use it for any stream with spoken content: corporate and public events, education, government broadcasts, live auctions, and viewers who watch with the sound off or who are hard of hearing.

## How it works

1. You turn on AI Live Captions for a stream and choose the spoken (source) language and any translation (target) languages.
2. When the stream goes live, its audio goes to an Automatic Speech Recognition (ASR) engine. The engine writes the speech out as text and translates it.
3. The captions travel on their own real-time text channel, separate from the video. The nanoStream Player, or your own page, subscribes to that channel and shows the text over the video.
4. When the stream ends, captions stop on their own. If the stream is recorded for replay, the caption files are ready for download shortly after.

Captions start automatically as soon as the stream is live. The first lines typically appear within 5–7 seconds, depending on the ASR engine. There is no separate start or stop call.

> [!NOTE]
> Because captions are a separate text stream, you decide where and how to show them: in the nanoStream Player embed, in an overlay in your own player, or anywhere else on your page. See [Show captions to viewers](#/exp/captions#show-captions-to-viewers).

## Before you start

| You need | Details |
|---|---|
| Account | A free account, or a production account with AI Live Captions enabled. See [Availability](#/exp/captions#availability-and-billing). |
| Stream | A stream on the nanocosmos platform. Create one in the Builder Hub, the nanoStream Dashboard or with the API. |
| Encoder | Any RTMP encoder: OBS, vMix, ffmpeg or a hardware encoder. |
| Speech | Someone speaking in the stream, in the language you choose as the source. |

## Languages and engines

The **source language** is the language spoken in the stream. The **target languages** are the translations you want in addition. A transcript in the source language is always created, so you only add target languages for translations.

The standard engine is **Deepgram**, an ASR engine built for real-time captioning. It supports transcription and translation, so any source language below can be combined with any target language.

| Language | Code | Language | Code |
|---|---|---|---|
| Bulgarian | `bg` | Italian | `it` |
| Catalan | `ca` | Japanese | `ja` |
| Czech | `cs` | Korean (generic) | `ko` |
| Danish | `da` | Korean (South Korea) | `ko-KR` |
| Danish (Denmark) | `da-DK` | Latvian | `lv` |
| Dutch | `nl` | Lithuanian | `lt` |
| Flemish (Belgium) | `nl-BE` | Malay | `ms` |
| English (generic) | `en` | Norwegian | `no` |
| English (United States) | `en-US` | Polish | `pl` |
| English (Australia) | `en-AU` | Portuguese (generic) | `pt` |
| English (United Kingdom) | `en-GB` | Portuguese (Brazil) | `pt-BR` |
| English (India) | `en-IN` | Portuguese (Portugal) | `pt-PT` |
| English (New Zealand) | `en-NZ` | Romanian | `ro` |
| Estonian | `et` | Russian | `ru` |
| Finnish | `fi` | Slovak | `sk` |
| French (generic) | `fr` | Spanish (generic) | `es` |
| French (Canada) | `fr-CA` | Spanish (Latin America) | `es-419` |
| German (generic) | `de` | Swedish (generic) | `sv` |
| German (Switzerland) | `de-CH` | Swedish (Sweden) | `sv-SE` |
| Greek | `el` | Turkish | `tr` |
| Hindi | `hi` | Ukrainian | `uk` |
| Hungarian | `hu` | Vietnamese | `vi` |
| Indonesian | `id` | | |

All languages work as source and as target.

> [!TIP]
> Use a regional code such as `es-419` or `en-AU` when most of your audience is from that region: recognition of regional accents, vocabulary and spelling improves. Otherwise the generic code (`es`, `en`) is enough.

### Missing a language or need your own model?

Additional ASR engines can be enabled on request, and nanocosmos can integrate a speech service of your choice, including your own AI captioning model, for regional or minority languages or regulated environments. [Get Free Streaming Advice](https://www.nanocosmos.net/contact/) to discuss your use case.

<!-- VERIFY: custom AI model integration is stated in marketing-context only; the docs say only "additional speech services / other engines upon request". Confirm what "integrate your own model" means technically before promising more. The Analytics Live Captions page also lists a "Whisper" engine — confirm whether Whisper is selectable and under which `engine` value. -->

## Set it up

Pick the way that fits your workflow. All three write the same stream setting.

:::tabs
@tab Builder Hub
**Who can use it:** free account, or production account with AI Live Captions on. Guests see captions in the **Live Captions** demo only.

| Account | What happens |
|---|---|
| Guest | Marked **Sign in** in the menu. Open the **Live Captions** demo under **Demos** to see captions on our sample stream. |
| Free account | Works. |
| Production account, AI Live Captions on | Works. |
| Production account, AI Live Captions off | The bar above the page reads *Live Captions is not on your account yet.* with **Upgrade**, which emails our sales team with your organisation filled in. The demo stays under **Demos**. |

Open **Build › Stream › Add AI Captions/Translations** at [builder.nanocosmos.net](https://builder.nanocosmos.net). The steps open one after the other.

1. **Login.** Your Builder Hub sign-in carries over; the step is already done.
2. **Your stream.** Click **Create new stream**, or **Load your Stream** and enter its stream name. The hub preselects the stream on your Home card.
3. **Live Replay.** Leave it on to replay your stream with captions after it ends. Caption files are only made for a recorded run.
4. **Live Captions.**
   1. Under **Source Language**, select the language spoken in your stream.
   2. Under **Target Language**, add the translations you want. Leave it empty for captions in the spoken language only.
   3. Optionally open **Advanced options** to choose the AI engine and model.
   4. Click **Enable Live Captions**. The step then reads **Captions on** with your languages.

   ![Builder Hub Live Captions step with English as source language and German and Spanish as target languages](https://docs.nanocosmos.net/assets/images/captions-languages-9c72ad8aaac99d6602bdf41e7a287da9.webp "Pick the spoken language and the translations, then click Enable Live Captions.")
5. **Go Live.** Copy the **Server** and **Stream name** into your encoder and start streaming. Captions begin on their own. The page shows **Stream connected — Live Captions are active.** Open the captions player to watch, with one tab per language.
6. **Replay & download.** Stop your encoder; captions stop with it. About 1–2 minutes later, click **Watch Replay** to check the timing, and download each language under **Caption files of this run**.

To change languages later, click **Edit** on the Live Captions step, or **Turn off captions**. A change applies the next time you start (or restart) your encoder.

**See it on a sample stream**, above the setup, plays one of our recorded streams with captions in several languages.
<!-- VERIFY: the old exp/captions text said "See it on a sample stream" works without an account; the hub guide says guests get "Sign in" for this tool and use the Live Captions demo under Demos instead. Check whether guests can reach the sample stream on the setup page. -->

**What you get:**

- Live captions in the spoken language and every translation you added, switchable by your viewers.
- A replay with captions, when Live Replay is on.
- Caption files for each language, as **VTT**, **SRT** and **TXT**. Each run on the same stream gets its own files.

Still stuck? Click **Contact Support** on the page, or see [Get support](#/help/support).
@tab Dashboard
**Who can use it:** free account, or production account with AI Live Captions enabled, signed in at [dashboard.nanostream.cloud](https://dashboard.nanostream.cloud).

1. Create a stream at [dashboard.nanostream.cloud](https://dashboard.nanostream.cloud).
2. In the stream creation form, select the caption engine, the spoken language, and one or more target languages.
3. Click **Create stream**.

To change or remove captions later, open the **Live Captions** tab of the stream in the Stream Overview, Playout Overview or Webcaster Overview. Click **Edit** to change the engine or languages, or **Confirm & Delete** to remove captions.

**What you get:** the **Live Captions** tab shows a caption player with a language selector, the playback token for secure streams, and the caption playout URLs for each language.
@tab API
**Who can use it:** anyone with an API key of an organisation that has AI Live Captions enabled.

Captions are a stream option. One call turns them on:

```bash
curl -X POST https://bintu.nanocosmos.de/stream/YOUR_STREAM_ID/options \
  -H "X-BINTU-APIKEY: YOUR_API_KEY" \
  -H "content-type: application/json" \
  -d '{
    "name": "captions",
    "options": {
      "engine": "deepgram",
      "sourceLanguage": "en",
      "targetLanguages": ["de"]
    }
  }'
```

**What you get:** captions start with the next ingest, on the caption channels described below. The full flow, with editing, removing, monitoring and transcript download, is in the [AI Live Captions API](#/exp/captions-api).
:::

> [!IMPORTANT]
> Caption settings apply from the next ingest. If you change them while the stream is live, stop and restart the stream in your encoder.

## Show captions to viewers

Viewers see captions only where your page shows the caption channel. You have three options:

| Option | Effort | Use it when |
|---|---|---|
| Builder Hub and Dashboard players | None | You want to check captions or share a test link |
| Caption player embed (iframe) | One `<iframe>` | You want a ready player with captions on your website |
| nanoStream Messenger library | A few lines of JavaScript | You have your own player or UI and want full control over the caption style |

### Caption channels

Every language pair is its own caption channel, named `STREAMNAME-SOURCE-TARGET`. For a stream `XXXXX-YYYYY` with source `en` and target `de`:

| Channel | Content |
|---|---|
| `XXXXX-YYYYY-en-en` | Transcript in the spoken language (always available) |
| `XXXXX-YYYYY-en-de` | German translation |

Channel names are case-sensitive and must match the configured languages exactly.

### Embed the caption player

The caption player is the nanoStream Player with captions as an overlay. Configure it with URL parameters:

| Parameter | Description | Example |
|---|---|---|
| `group.id` | Stream name or stream ID | `XXXXX-YYYYY` |
| `caption.channel` | Caption channel to show | `XXXXX-YYYYY-en-de` |
| `group.apiurl` | Optional. Base URL of the nanoStream REST API | `https://bintu.nanocosmos.de` |
| `caption.token` | Playback token for the captions. Secure streams only. | `<YOUR_JWT>` |
| `group.security.jwtoken` | Playback token for the video. Secure streams only. | `<YOUR_JWT>` |

```html
<iframe
  src="https://nmessenger.nanostream.cloud/client/embed/nanoplayer.html?group.id=<STREAM_NAME>&caption.channel=<CAPTION_CHANNEL>"
  width="100%"
  height="720"
  frameborder="0"
  allowfullscreen>
</iframe>
```

For a secure stream, append `&caption.token=<YOUR_JWT>&group.security.jwtoken=<YOUR_JWT>`. Use the same token for both: all its restrictions (streams, domain, expiry) apply to video and captions alike. Create tokens on your server and keep them short-lived. See [Playback tokens](#/protect/tokens).

The player connects to the caption service, shows the captions at the bottom of the video, and reconnects on its own if the connection drops.

To build captions into your own player, see [Show captions in your own player](#/exp/captions-api) on the API page.

### Secure and non-secure streams

<!-- VERIFY: the Dashboard captions page says "Live captions are only available for secure playback", and the support reference says secure playback must be enabled for the organisation. The newer Live Captions overview and the "Retrieve captions" page document non-secure streams (iframe without tokens, `null` token for the Messenger). This page follows the newer pages. Confirm with product. -->

AI Live Captions work with secure and non-secure streams. For a secure stream, the caption channel needs a valid playback token, just like the video. For a non-secure stream, leave the tokens out.

## Availability and billing

<!-- VERIFY: availability contradiction across sources. (1) docs/cloud/live_captions: "enabled for all organizations". (2) docs/dashboard/live_captions: check Enabled Packages, "Upgrade needed" → contact us. (3) API guide: endpoints return 403 LiveCaptioningNotEnabled when not enabled by nanocosmos. (4) Builder Hub: free accounts have it; production accounts may show it "off" with an Upgrade button. This page states the Builder Hub/API behaviour. -->

- **Free account:** AI Live Captions is included, together with every other feature.
- **Production account:** AI Live Captions is enabled per organisation. Check it in the nanoStream Dashboard under **Organisation › Enabled Packages**. If it shows **Upgrade needed**, the Builder Hub marks the tool as off and offers **Upgrade**, and the API returns `403` with `LiveCaptioningNotEnabled`. [Contact us](https://www.nanocosmos.net/contact/) to turn it on.

Caption usage is measured as caption session uptime per stream and language. You see it in [nanoStream Analytics](#/analytics/dashboard). For packages and prices, see [nanocosmos pricing](https://www.nanocosmos.net/pricing/).

## Troubleshooting

| Problem | Check |
|---|---|
| No captions appear | Captions are turned on for the stream (in the Builder Hub: **Enable Live Captions** was clicked for this stream); someone speaks the source language; the stream was re-ingested after the change; the caption channel name matches the configured languages exactly. |
| No video | The server and stream name in your encoder are correct. |
| *Not available with this engine* (Builder Hub) | That language isn't a translation target for the selected engine. Pick another language, or switch the engine in **Advanced options**. |
| No replay | Live Replay was off for the run. Turn it on before the next one. |
| Captions appear for some languages only | Each language has its own channel. Add the target language to the stream, then restart the stream. |
| Secure stream: captions or video don't load | The token is valid and not expired, and it is passed in both `caption.token` and `group.security.jwtoken`. |
| API returns `403 LiveCaptioningNotEnabled` | AI Live Captions is not enabled for your organisation. See [Availability](#/exp/captions#availability-and-billing). |
| API rejects the language setup | `targetLanguages` must not contain the source language or one of its regional variants. |
| No caption files after the stream | Files appear about one to two minutes after the stream ends, and only when the stream was recorded for replay. |
| Wrong language recognised | The source language doesn't match the speech. Change it and restart the stream. |

## Next steps

- [AI Live Captions API](#/exp/captions-api): configure captions, show them in your own player, download transcripts
- [Live replay](#/exp/replay): let viewers watch the stream again, with captions
- [Playback tokens](#/protect/tokens): secure streams and caption channels
- [Metrics explained](#/analytics/metrics): caption usage in nanoStream Analytics

> [!TIP]
> **Try it in the Builder Hub:** open **AI Live Captions** to add captions and translations to your own stream, or watch the **Live Captions** demo without an account. [Start for Free](https://builder.nanocosmos.net)
