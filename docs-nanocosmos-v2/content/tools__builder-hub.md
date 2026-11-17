---
id: tools/builder-hub
title: Builder Hub
description: The Builder Hub at builder.nanocosmos.net - how to get in, the three account types, every tool and demo, Home, streams, AI Tools and support.
updated: 2026-11-17
---

The Builder Hub at [builder.nanocosmos.net](https://builder.nanocosmos.net) is where you create streams, go live and try every tool of the nanocosmos platform without leaving the page. Add captions, branding, analytics and security to your own streams, or watch each feature first on sample content we stream for you. Existing customers sign in with their nanoStream Dashboard login; the Dashboard stays as it is and runs side by side.

## Tool guides

- [Sign in, accounts & usage](#/hub/accounts)
- [Builder Hub, Dashboard or API: which to use](#/tools/which-tool)
- [Instant Live Stream](#/hub/instant-live-stream)
- [Go Live Workflow](#/hub/go-live-workflow)
- [Upload video](#/hub/video-upload)
- [Demos](#/hub/demos)

Every other tool is documented on its feature page, where **Set it up** shows the Builder Hub steps next to the Dashboard and API:

- [Set up Adaptive Bitrate](#/process/abr)
- [AI Captions/Translations](#/exp/captions)
- [Record on demand](#/exp/recording)
- [Live replay](#/exp/replay)
- [Multi-Camera](#/exp/multi-camera)
- [Multi-Player and Live wall](#/exp/multi-player)
- [Manage tokens](#/protect/tokens)
- [Analytics](#/analytics/overview)
- [Chroma key and branded outputs](#/studio/chroma-start)
- [AI Skills](#/ai/agent-skills)

## Three ways in

| Way in | What you get |
|---|---|
| **Guest** | No account. Create test streams and watch every demo. Test streams run on a shared demo account and are not kept. |
| **Free account** | Every feature in the platform, on your own streams, with 50 GB of traffic free every month. No credit card. |
| **Existing nanocosmos login** | Sign in with your nanoStream Dashboard email and password. You see your own organisation, with your contract and no Builder Hub limits. |

You can switch at any time with **Sign in** and **Start For Free** in the header, or from the account menu. Account types and limits are explained in [Free account, packages & limits](#/gs/account).

## Your first visit

1. Open [builder.nanocosmos.net](https://builder.nanocosmos.net).
2. Under **What do you want to build with real-time video?**, type what you want to build in a sentence and click **Continue** (or press Ctrl+Enter, ⌘+Enter on a Mac).
   - **Skip, just start streaming** takes you straight in as a guest; open **Instant Live Stream** from there. See [Sign in, accounts & usage](#/hub/accounts).
   - **Already have an account? Sign in** goes straight to the sign-in form.
3. The hub matches the words you typed to one of its pre-set use-case profiles, the industry experiences (iGaming & Live Casinos, Horse Racing, Live Auctions, Corporate Events, Public Safety, or Educational Services & Training), and shows the tools for it. There is no AI behind this: it's word matching against fixed profiles. If nothing matches, you get every tool. Click **Show me every tool** to skip it.
4. Answer **Do you have a nanocosmos account?**:
   - **Yes, sign me in**: existing customers too.
   - **No, create a free account**: every feature, 50 GB of traffic a month. See [Quickstart, Step 1](#/gs/quickstart).
   - **Just have a look**: as a guest, with sample content.

### Industry experiences

With an industry picked, the hub speaks your industry's language: a stream is a *table* (iGaming), *race* (Horse Racing), *sale* (Live Auctions), *event* (Corporate Events), *feed* (Public Safety) or *session* (Education), from the menu to the buttons. Home suggests the outcomes your industry needs most and ticks each one you've tried. Change or clear the industry from the account menu with **Change industry**; **Everyone** brings back every tool with no industry wording.

## Home

Home is where you land once you're in. From the top:

- **Account status**: *Guest · shared demo account*, a usage bar *Free account · Traffic this month: … of 50 GB* with **See packages**, or a **Production** badge.
- **Your stream**: the stream card. With no stream yet, **Create your stream** makes your first one. Once you have one, the card shows its **Stream name**, **RTMP server** and **Stream key** with **Copy** buttons, a **Live** or **Not live** badge, and a preview that starts on its own when the stream goes live. **New stream** creates another.
- **Key numbers**: four tiles from nanoStream Analytics: **Traffic this month**, **Peak viewers**, **Playback start success** and **Latency** (the last three over 24 hours). A guest sees only their own test streams; signed in, you see the whole organisation.
- **Your streams**: the five newest streams, live ones first. Click one to make it the stream on your card.

Home refreshes on its own: stream states every few seconds, the numbers every minute.

![Home for a free account: the usage line with See packages, the stream card with preview, RTMP server and stream key, the Key numbers tiles and the Your streams list](https://docs.nanocosmos.net/assets/images/start-home-free-1a27b69e9f654fd6a6b8a1fc1dbea525.webp "Home on a free account in the iGaming experience: your stream card, key numbers and newest streams on one screen.")

### Streams and Live wall

**Streams** in the menu (or your industry's word, for example **Tables**) lists every stream of your organisation, newest first, with **All**, **Live** and **Not live** filters and **New stream**. As a guest it shows the test streams of this session. The **Live wall** tab plays every stream that is live right now, muted, side by side, and updates on its own.

## Tools

Tools are under **Build** in the menu, in four groups. Names below are exactly as they appear in the hub.

| Group | Menu item | What it does | Docs |
|---|---|---|---|
| Stream | **Instant Live Stream** | Go live from your browser or encoder and watch it in real time, with latency measured live | [Instant Live Stream](#/hub/instant-live-stream), [Quickstart](#/gs/quickstart) |
| Stream | **Go Live Workflow** | The guided path: sign in, pick or create a stream, go live from your encoder, watch and replay. Captions are off unless you add them. | [Go Live Workflow](#/hub/go-live-workflow), [First stream](#/gs/first-stream) |
| Stream | **Set up Adaptive Bitrate** | Describe your viewers, get suggested qualities, go live and watch each quality | [Adaptive Bitrate Streaming](#/process/abr) |
| Stream | **Record on demand** | Start and stop recordings of a live session, play them back on demand | [On-Demand Recording](#/exp/recording), [Live replay](#/exp/replay) |
| Stream | **AI Captions/Translations** | Live captions and translations on your own stream, transcripts as VTT, SRT or TXT | [AI Live Captions](#/exp/captions) |
| Stream | **Upload video** | The VOD Uploader: an MP4 file or URL is transcoded to HLS for on-demand playout at scale. Opens at vodtrans.nanostream.cloud in a new tab. | [Upload video](#/hub/video-upload), [Live Processing](#/process/live-processing) |
| Stream | **Set up multi-camera** | Add your camera angles, then switch between them live | [Multi-Camera](#/exp/multi-camera) |
| Analytics | **View analytics** | nanoStream Analytics: viewers, usage, latency and quality on boards you arrange | [nanoStream Analytics](#/analytics/overview), [Analytics dashboard tour](#/analytics/dashboard) |
| Security | **Manage tokens** | Create access tokens for the APIs and playback tokens for your viewers, and see token revocation with Guardian | [Playback tokens](#/protect/tokens) |
| Multi-Brand | **Set up chroma key** | nanoStudio Chroma: key colour, despill and branded backgrounds against a live composite, then push every branded output live | [nanoStudio Chroma](#/studio/chroma-start) |
| Multi-Brand | **Watch branded outputs** | Your green-screen input and every branded output, side by side | [nanoStudio Chroma](#/studio/chroma-start), [Branded outputs](#/studio/chroma-outputs) |

<!-- VERIFY: "Upload video" links to process/live-processing as the closest page; there is no VOD Uploader page in the IA. Decide where the VOD Uploader is documented. -->

### What each account can use

| | Guest | Free account | Production account |
|---|---|---|---|
| Instant Live Stream, Set up Adaptive Bitrate | Yes, as test streams on the shared demo account | Yes | Yes (Set up Adaptive Bitrate when ABR is on your account) |
| Go Live Workflow, Record on demand, AI Captions/Translations, Set up multi-camera | No: marked **Sign in**, or opens the matching demo | Yes | Yes, when the feature is on your account |
| View analytics | Sign-in prompt, or the sample data demo | Your own data | Your own data |
| Manage tokens | Token revocation on our demo stream; creating tokens needs an account | Yes | Yes |
| Set up chroma key, Watch branded outputs | The sample content | Yes | Yes |
| Demos | Every demo | Every demo | Demos for features not yet on your account |

When a production account doesn't have a feature, its tool stays in the menu marked off, and the bar above the page reads *<Feature> is not on your account yet.* with **Upgrade**, which emails our sales team with your organisation filled in.

<!-- VERIFY: availability table built from the live hub's AUDIENCE map (v1.55.8) and the 2026-10-29 Builder Hub docs; "Upload video" is listed for guests in the map but is an external tool, so it is left out of the table. -->

## Demos

**Demos** play sample content we stream for the hub. You need no stream, encoder or account, and nothing in a demo touches your account.

| Group | Demo | Shows | On your own streams |
|---|---|---|---|
| Stream | **Live Captions** | Captions in several languages, switchable, with VTT/SRT/TXT downloads | AI Captions/Translations |
| Stream | **Live & Replay Player** | Rewind into a live stream and jump back live (Live replay) | Record on demand |
| Stream | **Multi-Camera Preview** | Four angles, cut by click, keys 1 to 4 or **Take Next** | Set up multi-camera |
| Stream | **Multi-Player** | Four live streams in one player, in tabs, 2×2 or a list | Live wall |
| Analytics | **Analytics with sample data** | Every Analytics board on an invented account | View analytics |
| Multi-Brand | **Chroma key with sample content** | Key tuning on our green-screen stream | Set up chroma key |
| Multi-Brand | **Multi-Branding for Live Dealers**, **for Influencers**, **for Commentators** | One feed, four branded outputs in sync | Watch branded outputs |

Every demo page has **Learn how it works**, which sums up what to look for. As a guest, **Try it with your own content** opens the free sign-up.

## Pricing, Contact and AI Tools

- **Pricing › Packages** compares the packages, with monthly or yearly billing, and books one through secure checkout. Shown to guests and free accounts. See [Free account, packages & limits](#/gs/account).
- **Contact** opens a support ticket form: name, email, issue, severity, and optionally account, stream name, time (UTC) and location. For an outage, choose **Production system down**. You can also write to support@nanocosmos.net. See [Get support](#/help/support).
- **AI Tools** holds two things, neither of them an AI inside the hub. **AI Skills** shows our Agent Skills and how to add them to your own AI assistant; see [Agent Skills](#/ai/agent-skills). The question box (*How do I…, where is…*) finds the hub tool and docs page for what you type: it matches your key words against the hub's list of tools and searches the docs, so short questions with the key words work best. See [Build with AI](#/ai/overview).

## Account page and account menu

Click your organisation's name (or **Guest**) in the header. The account menu says which account type you're on and offers **Change industry**, **Contact support**, packages, and **Sign out** (**Leave guest mode** as a guest). Signed in, the account page shows your login and role, your organisation and its hash, this month's traffic and viewers, your features, and the users of your organisation. To invite users or change roles, use the [nanoStream Dashboard](#/tools/users-roles).

## Developer mode

Developer mode shows the API calls behind a hub page, in order, in TypeScript, cURL, JavaScript, Python, Go or PHP, with the roles allowed to make each call and an example response. The code is filled in with your selected stream but never with your credentials: keys come from environment variables such as `BINTU_API_KEY` and `NANO_API_TOKEN`.

<!-- VERIFY: the live hub (v1.55.8) hides Developer mode since 2026-10-29 (DEV_MODE = false: no toggle, no search result). Keep this section only if it is switched back on at launch; otherwise remove it or mark it as coming back. -->

## Secure playback in the hub

If your organisation has secure playback switched on, the players in the hub (Home preview, Live wall, branded outputs) create the playback token for you. While that happens the player shows *Starting secure playback…*. If no token can be created, sign out and sign in again with an admin login of your organisation.

## What can go wrong

| Message | What to do |
|---|---|
| *That email and password don't match. Please try again.* | Check the login, or use **Forgot password?** |
| *Could not reach the sign-in service. Please try again.* | Retry; check your network or proxy. |
| *Your session ended. Please sign in again.* | Sign in again. |
| A tool asks you to sign in as a guest | It runs on your own streams; create a free account. |
| *<Feature> is not on your account yet.* | Click **Upgrade**, or contact support. |

> [!TIP]
> **Try it in the Builder Hub:** every tool on this page, as a guest or with a free account. [Start for Free](https://builder.nanocosmos.net)

## Next steps

- [Quickstart: live in 5 minutes](#/gs/quickstart)
- [Builder Hub, Dashboard or API: which to use](#/tools/which-tool)
- [Free account, packages & limits](#/gs/account)
