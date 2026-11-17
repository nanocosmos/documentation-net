---
id: hub/video-upload
title: Video upload
description: Upload a video file or URL with the VOD Uploader from the Builder Hub and get it transcoded to HLS for on-demand playout at scale.
updated: 2026-11-17
---

Upload video takes a recorded video file and makes it playable on demand for any number of viewers. You add an MP4 file or the URL where it's stored, the nanoStream VOD Uploader transcodes it to HLS, and you publish it for a nanoStream stream group as HLS or MP4 video on demand. Use it for content that isn't live: clips, replays from other sources, trailers.

## Who can use it

| Account | What happens |
|---|---|
| Guest | Marked **Sign in** in the menu. Create a free account or sign in first. |
| Free account | Works. |
| Production account | Works. |

<!-- VERIFY: the live hub's AUDIENCE map lists Upload video for guests too, but NEEDS_ACCOUNT includes it and the launcher card carries the "Sign in" tag. This page follows the visible "Sign in" tag. Also confirm how the VOD Uploader at vodtrans.nanostream.cloud signs you in (it opens in a new tab, outside the hub's sign-in) and whether VOD traffic counts against the free account's 50 GB. -->

## Before you start

- An MP4 video file, or a URL where the file can be downloaded.
- A nanoStream stream group to publish the video for. See [Stream groups](#/process/stream-groups).

## Upload a video

1. In the menu, open **Build › Stream › Upload video**. The page sums up **How it works**.
2. Click **Click here to open the VOD Uploader ↗**. The VOD Uploader opens in a new tab at vodtrans.nanostream.cloud.
3. **Add your video:** upload an MP4 file, or paste the URL where it's stored.
4. **Transcode to HLS:** the uploader transcodes the file to HLS, the format every browser and device can play.
5. **Play it out at scale:** publish it for a nanoStream stream group as HLS or MP4 video on demand.

<!-- VERIFY: steps 3-5 use the wording of the hub's "How it works" card (v1.55.x). The VOD Uploader's own button and field labels could not be checked (vodtrans.nanostream.cloud was not reachable from the writing environment); add them once verified. -->

## What you get

A video-on-demand version of your file, transcoded to HLS, that plays in any browser and on any device and is delivered for large audiences. It's file-based playout, not a live stream: viewers start it whenever they like.

## What can go wrong

| Symptom | What to do |
|---|---|
| The uploader doesn't open | Open [vodtrans.nanostream.cloud](https://vodtrans.nanostream.cloud/) directly in a new tab. |
| The file is rejected | The VOD Uploader takes MP4 files. Export other formats to MP4 first. |
| A URL can't be loaded | Check that the URL points to the video file itself and can be opened from the internet. |
| Anything else | [Get support](#/help/support), with the file name and the time of the upload. |

> [!NOTE]
> **Detailed documentation:** [Stream groups](#/process/stream-groups) · [Live Processing](#/process/live-processing) (recording and replay of live streams) · [Playback technologies: MOQ, H5Live, HLS](#/play/technologies)

<!-- VERIFY: there is no dedicated VOD Uploader page in the IA; the links above are the closest canonical pages. Decide where the VOD Uploader is documented. -->

## Next steps

- [On-Demand Recording in the hub](#/hub/recording): record moments of a live stream instead
- [Live replay](#/exp/replay): let viewers rewind a live stream
- [Get support](#/help/support)
