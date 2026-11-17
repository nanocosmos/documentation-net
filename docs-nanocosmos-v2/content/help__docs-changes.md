---
id: help/docs-changes
title: What changed in the docs
description: How the new nanocosmos docs are organised, which product names changed, and where every page of the old docs lives now.
updated: 2026-11-17
---

The nanocosmos docs have been rebuilt from scratch. The old site grew over four product generations and was organised by product version. The new docs are organised by what you want to do, use the current product names, and keep one canonical page per topic. This page shows what was renamed and where every old page went.

## What's different

- **Organised by task.** The docs separate what the platform does (nanoStream, nanoStudio) from how you use it (Builder Hub & Dashboard, APIs & SDKs including Build with AI). Inside nanoStream, sections follow the path of a stream: ingest, process, deliver & play, protect & measure, experience. Each feature page has a **Set it up** section with a tab per way in.
- **One page per topic.** The old docs often had the same topic three or four times (Dashboard v2, v3/v4, v5 and the Builder Hub). Each topic now has one current page, and legacy versions are described in [Legacy & retired docs](#/help/legacy).
- **Current names.** Product names follow the table below. Code identifiers such as `NanoPlayer`, `h5live.*` config keys, `bintu-*` hostnames and `X-BINTU-*` headers are unchanged.
- **Builder Hub first.** New users start in the [Builder Hub](#/tools/builder-hub) with a free account. The [nanoStream Dashboard](#/tools/dashboard) remains the full console for organisations.

## Renamed products and terms

| Old name | New name | Note |
|---|---|---|
| nanoStream Cloud, nanoStream Platform, bintu.live | nanocosmos, the nanocosmos platform | |
| — | **nanoStream** (streaming core) and **nanoStudio** (production core) | The platform's two cores, always in this order |
| Cloud Dashboard, nanoStream Cloud Dashboard, cloud frontend, Bintu Dashboard | nanoStream Dashboard | |
| H5Live Player, nanoPlayer, nanoStream H5Live Player | nanoStream Player | "H5Live" stays as the name of the playback technology |
| MoQ, moq, Live-MoQ | MOQ (Media over QUIC) | |
| nanoStream WebRTC.live, WebRTC.live, WebRTC client, webcaster lib | nanoStream Webcaster | |
| nanoStream Cloud Analytics, Analytics Dashboard (as product name), nanoMetrics | nanoStream Analytics | "Analytics dashboard" still names its web interface |
| bintu API | nanoStream REST API | Also called the bintu API; hostnames and headers keep the bintu name |
| — | nanoStream Real-Time API | Recording and Multi-Camera switching endpoints |
| Live Captions, nanoStream Live Captions | AI Live Captions | Includes translations |
| Chroma Key, Chroma Key tool, chromakey, nanoChroma | nanoStudio Chroma | |
| Builders Hub, Test Hub | Builder Hub | |
| Create a stream, Instant Test | Instant Live Stream | Builder Hub tool |
| Session Recording | On-Demand Recording | Game Round Recording is the iGaming use case |
| multicam, stream switching (as product name) | Multi-Camera | "Stream switching" is still the player feature |
| free trial, trial account | free account | |
| AI builder | Agent Skills | "AI Skills" is the Builder Hub page |
| organization | organisation | Matches the product UI |
| nanoStream Control, nanoControl, nanoMeet, nanoLive | — | Discontinued; not documented |

## Removed content

These old pages have no new equivalent. Their URLs redirect to the closest useful page.

| Old page | Why it was removed |
|---|---|
| `/empty-markdown-page` | Docusaurus template page with no content |
| `/blog/*` | Docusaurus template blog with sample posts |
| `/search` | Old site search page; the new site has its own search |
| `/docs/tutorial/getting_started` | Empty "Video Tutorials" page |
| `/docs/nanoplayer/nanoplayer_blogposts` | Only linked to a blog search |
| `/docs/cloud/live-recording-vod` | Deprecated feature; replaced by Live Processing recording |
| SDK-era FAQ pages: `faq_streaming`, `faq_devices_support`, `faq_purchase_and_license`, `faq_adv_codec_config` | Orphaned pages about encoder SDKs, Flash, browser plugins, outdated ports and licensing of discontinued products. Still-valid answers moved to the new [FAQ](#/help/faq) |
| Release history pages | Summarised on [Release notes](#/help/releases) |
| `/docs/cloud/network-diagnostics-mtr` | Long mtr guide not carried over; [Network diagnostics](#/help/network) covers what support needs |

## Old URL → new page

Every page of the old docs (from the old sitemap, plus `/docs/user_roles`) and where it redirects. All `/blog/*` URLs redirect to [Welcome](#/gs/welcome). For legacy versions, see [Legacy & retired docs](#/help/legacy).

| Old URL | New page | Note |
|---|---|---|
| `/empty-markdown-page` | removed | Docusaurus template page ("Markdown page example"); redirect to gs/welcome |
| `/search` | removed | Old site search; the new site has its own search |
| `/docs/analytics/alerting` | [analytics/alerts](#/analytics/alerts) |  |
| `/docs/analytics/api` | [api/analytics](#/api/analytics) |  |
| `/docs/analytics/api-docs` | [api/analytics](#/api/analytics) |  |
| `/docs/analytics/api-error-codes` | [api/analytics](#/api/analytics) | Error codes section |
| `/docs/analytics/api-releases` | [help/releases](#/help/releases) | Index page |
| `/docs/analytics/api-releases/history` | [help/releases](#/help/releases) | Summarised |
| `/docs/analytics/api-releases/latest` | [help/releases](#/help/releases) |  |
| `/docs/analytics/dashboard` | [analytics/dashboard](#/analytics/dashboard) |  |
| `/docs/analytics/dashboard-releases` | [help/releases](#/help/releases) | Index page |
| `/docs/analytics/dashboard-releases/history` | [help/releases](#/help/releases) | Summarised |
| `/docs/analytics/dashboard-releases/latest` | [help/releases](#/help/releases) |  |
| `/docs/analytics/dashboard/adaptive-bitrate` | [analytics/dashboard](#/analytics/dashboard) | ABR page of the Analytics dashboard |
| `/docs/analytics/dashboard/breakdown` | [analytics/dashboard](#/analytics/dashboard) |  |
| `/docs/analytics/dashboard/guardian` | [protect/guardian](#/protect/guardian) | Guardian view |
| `/docs/analytics/dashboard/h5live` | [analytics/dashboard](#/analytics/dashboard) |  |
| `/docs/analytics/dashboard/home` | [analytics/dashboard](#/analytics/dashboard) |  |
| `/docs/analytics/dashboard/live-captions` | [analytics/dashboard](#/analytics/dashboard) | Captions usage page |
| `/docs/analytics/dashboard/moq` | [analytics/dashboard](#/analytics/dashboard) |  |
| `/docs/analytics/dashboard/troubleshooting` | [analytics/dashboard](#/analytics/dashboard) | Also referenced from help/troubleshooting |
| `/docs/analytics/dashboard/webcaster` | [analytics/dashboard](#/analytics/dashboard) |  |
| `/docs/analytics/dashboard/worldmap` | [analytics/dashboard](#/analytics/dashboard) |  |
| `/docs/analytics/email-notification` | [analytics/alerts](#/analytics/alerts) |  |
| `/docs/analytics/monitoring` | [analytics/alerts](#/analytics/alerts) | Stream health monitoring |
| `/docs/builder-hub/builder_hub_accounts` | [hub/accounts](#/hub/accounts) | Accounts & access |
| `/docs/builder-hub/builder_hub_adaptive_bitrate` | [hub/abr](#/hub/abr) | Set up Adaptive Bitrate |
| `/docs/builder-hub/builder_hub_ai_helper` | [hub/ai-skills](#/hub/ai-skills) | AI helper is now AI Tools › AI Skills |
| `/docs/builder-hub/builder_hub_analytics` | [hub/analytics](#/hub/analytics) | View analytics |
| `/docs/builder-hub/builder_hub_analytics_boards` | [hub/analytics](#/hub/analytics) | Boards & Custom Query |
| `/docs/builder-hub/builder_hub_chroma_key` | [hub/chroma](#/hub/chroma) | Set up chroma key, Watch branded outputs |
| `/docs/builder-hub/builder_hub_create_stream` | [hub/instant-live-stream](#/hub/instant-live-stream) | Create a stream is now Instant Live Stream |
| `/docs/builder-hub/builder_hub_demos` | [hub/demos](#/hub/demos) | Demos |
| `/docs/builder-hub/builder_hub_developer_mode` | [tools/builder-hub](#/tools/builder-hub) | Developer mode is hidden in the live hub |
| `/docs/builder-hub/builder_hub_getting_started` | [tools/builder-hub](#/tools/builder-hub) |  |
| `/docs/builder-hub/builder_hub_live_captions` | [hub/captions](#/hub/captions) | AI Captions/Translations |
| `/docs/builder-hub/builder_hub_multicamera` | [hub/multi-camera](#/hub/multi-camera) | Set up multi-camera |
| `/docs/builder-hub/builder_hub_overview` | [tools/builder-hub](#/tools/builder-hub) |  |
| `/docs/builder-hub/builder_hub_pricing` | [hub/accounts](#/hub/accounts) | Pricing & packages |
| `/docs/builder-hub/builder_hub_recording` | [hub/recording](#/hub/recording) | Record on demand |
| `/docs/builder-hub/builder_hub_tokens` | [hub/tokens](#/hub/tokens) | Manage tokens |
| `/docs/cloud-frontend-v3/Dashboard_ABR_Transcoding` | [process/abr](#/process/abr) | Dashboard v3/v4 (legacy) |
| `/docs/cloud-frontend-v3/Dashboard_Alerting` | [analytics/alerts](#/analytics/alerts) | Dashboard v3/v4 (legacy) |
| `/docs/cloud-frontend-v3/Dashboard_Getting_Started` | [tools/dashboard](#/tools/dashboard) | Dashboard v3/v4 (legacy) |
| `/docs/cloud-frontend-v3/Dashboard_Live_Processing` | [process/live-processing](#/process/live-processing) | Dashboard v3/v4 (legacy) |
| `/docs/cloud-frontend-v3/Dashboard_Metrics` | [analytics/overview](#/analytics/overview) | Dashboard v3/v4 (legacy) |
| `/docs/cloud-frontend-v3/Dashboard_nanoPlayer` | [play/embed](#/play/embed) | Dashboard v3/v4 (legacy); player snippets |
| `/docs/cloud-frontend-v3/Dashboard_Overview` | [tools/dashboard](#/tools/dashboard) | Dashboard v3/v4 (legacy) |
| `/docs/cloud-frontend-v3/Dashboard_Secure` | [protect/tokens](#/protect/tokens) | Dashboard v3/v4 (legacy) |
| `/docs/cloud-frontend-v3/Dashboard_Start_Streaming` | [gs/first-stream](#/gs/first-stream) | Dashboard v3/v4 (legacy) |
| `/docs/cloud-frontend-v3/Dashboard_Stream_Overview` | [tools/dashboard](#/tools/dashboard) | Dashboard v3/v4 (legacy) |
| `/docs/cloud-frontend-v3/Dashboard_Thumbnail` | [process/live-processing](#/process/live-processing) | Dashboard v3/v4 (legacy); thumbnails |
| `/docs/cloud-frontend-v3/Dashboard_User_Roles` | [tools/users-roles](#/tools/users-roles) | Dashboard v3/v4 (legacy) |
| `/docs/cloud-frontend/cloud-playback-tokens` | [protect/tokens](#/protect/tokens) | Dashboard v2 (legacy) |
| `/docs/cloud-frontend/cloud-readme` | [tools/dashboard](#/tools/dashboard) | Dashboard v2 (legacy) |
| `/docs/cloud-frontend/cloud-tags` | [process/tags](#/process/tags) | Dashboard v2 (legacy) |
| `/docs/cloud-frontend/getting_started` | [gs/first-stream](#/gs/first-stream) | Dashboard v2 (legacy) |
| `/docs/cloud-frontend/How_to_Delete_a_Stream` | [tools/dashboard](#/tools/dashboard) | Dashboard v2 (legacy) |
| `/docs/cloud-frontend/How_to_Find_Metrics` | [analytics/overview](#/analytics/overview) | Dashboard v2 (legacy) |
| `/docs/cloud-frontend/How_to_Log_in_to_the_nanoStream_Cloud` | [tools/dashboard](#/tools/dashboard) | Dashboard v2 (legacy) |
| `/docs/cloud-frontend/How_to_Setup_Low_Latency_Stream` | [gs/first-stream](#/gs/first-stream) | Dashboard v2 (legacy) |
| `/docs/cloud-frontend/How_to_Start_a_Stream` | [gs/first-stream](#/gs/first-stream) | Dashboard v2 (legacy) |
| `/docs/cloud-frontend/How_to_Use_the_nanoStream_Webcaster` | [ingest/webcaster](#/ingest/webcaster) | Dashboard v2 (legacy) |
| `/docs/cloud-frontend/nanoplayer-snippet` | [play/embed](#/play/embed) | Dashboard v2 (legacy) |
| `/docs/cloud-frontend/stream-list` | [tools/dashboard](#/tools/dashboard) | Dashboard v2 (legacy) |
| `/docs/cloud-frontend/transcoding-abr` | [process/abr](#/process/abr) | Dashboard v2 (legacy) |
| `/docs/cloud/analytics` | [analytics/overview](#/analytics/overview) |  |
| `/docs/cloud/analytics_for_low_latency_streams` | [analytics/overview](#/analytics/overview) |  |
| `/docs/cloud/bintu_api` | [api/rest](#/api/rest) |  |
| `/docs/cloud/bintu_custom_webhooks` | [api/webhooks](#/api/webhooks) |  |
| `/docs/cloud/bintu_stream_tags` | [process/tags](#/process/tags) |  |
| `/docs/cloud/cloud_getting_started` | [gs/first-stream](#/gs/first-stream) |  |
| `/docs/cloud/cloud_introduction` | [gs/how-it-works](#/gs/how-it-works) | Core concepts |
| `/docs/cloud/cloud_overview` | [gs/welcome](#/gs/welcome) |  |
| `/docs/cloud/defend_against_misuse_with_nanostream_guardian` | [protect/guardian](#/protect/guardian) |  |
| `/docs/cloud/guardian` | [protect/guardian](#/protect/guardian) |  |
| `/docs/cloud/how_to_setup_ingest_security` | [ingest/security](#/ingest/security) |  |
| `/docs/cloud/how_to_setup_streamgroups` | [process/stream-groups](#/process/stream-groups) |  |
| `/docs/cloud/live_captions` | [exp/captions](#/exp/captions) |  |
| `/docs/cloud/live_captions_api_guide` | [exp/captions-api](#/exp/captions-api) |  |
| `/docs/cloud/live_captions_retrieve` | [exp/captions-api](#/exp/captions-api) | Retrieving captions |
| `/docs/cloud/live_encoding` | [ingest/encoders](#/ingest/encoders) |  |
| `/docs/cloud/live_processing` | [process/live-processing](#/process/live-processing) |  |
| `/docs/cloud/live-recording-vod` | [process/live-processing](#/process/live-processing) | Removed: deprecated Live Recording and VOD; redirect to its replacement |
| `/docs/cloud/network-diagnostics` | [help/network](#/help/network) |  |
| `/docs/cloud/network-diagnostics-mtr` | [help/network](#/help/network) | Long mtr guide not ported (pending legal check) |
| `/docs/cloud/security` | [protect/overview](#/protect/overview) |  |
| `/docs/cloud/security_token_best_practices` | [protect/best-practices](#/protect/best-practices) |  |
| `/docs/cloud/security_token_guardian_view` | [protect/guardian](#/protect/guardian) |  |
| `/docs/cloud/security_token_revocation` | [protect/revocation](#/protect/revocation) |  |
| `/docs/cloud/srt_ingest` | [ingest/srt](#/ingest/srt) |  |
| `/docs/cloud/support` | [help/support](#/help/support) |  |
| `/docs/cloud/user_roles` | [tools/users-roles](#/tools/users-roles) |  |
| `/docs/dashboard/abr_transcoding` | [process/abr](#/process/abr) |  |
| `/docs/dashboard/alerts_and_advices` | [analytics/alerts](#/analytics/alerts) | Dashboard alerts & advices |
| `/docs/dashboard/analytics` | [analytics/overview](#/analytics/overview) | Dashboard usage & analytics |
| `/docs/dashboard/changes_v4_v5` | [help/legacy](#/help/legacy) | Summarised |
| `/docs/dashboard/code_snippets` | [play/embed](#/play/embed) |  |
| `/docs/dashboard/getting_started` | [tools/dashboard](#/tools/dashboard) | Sign-in and access |
| `/docs/dashboard/live_captions` | [exp/captions](#/exp/captions) |  |
| `/docs/dashboard/live_processing` | [process/live-processing](#/process/live-processing) |  |
| `/docs/dashboard/organization_overview` | [tools/dashboard](#/tools/dashboard) | Organisation overview |
| `/docs/dashboard/overview` | [tools/dashboard](#/tools/dashboard) |  |
| `/docs/dashboard/secure_playback` | [protect/tokens](#/protect/tokens) |  |
| `/docs/dashboard/start_streaming` | [gs/first-stream](#/gs/first-stream) |  |
| `/docs/dashboard/stream_overview` | [tools/dashboard](#/tools/dashboard) |  |
| `/docs/dashboard/user_management` | [tools/users-roles](#/tools/users-roles) |  |
| `/docs/dashboard/visual_enhancements` | [process/live-processing](#/process/live-processing) | Overlay and delay streams |
| `/docs/faq` | [help/faq](#/help/faq) |  |
| `/docs/faq/faq_adv_codec_config` | [help/faq](#/help/faq) | Orphaned SDK-era page; H.264 encoder-SDK tuning dropped |
| `/docs/faq/faq_devices_support` | [help/faq](#/help/faq) | Orphaned SDK-era page; native SDK, IE and Flash content dropped |
| `/docs/faq/faq_h5live_player_adjust_style` | [help/faq](#/help/faq) | Styling answers moved to play/embed and player/features |
| `/docs/faq/faq_h5live_player_general` | [help/faq](#/help/faq) |  |
| `/docs/faq/faq_purchase_and_license` | [help/faq](#/help/faq) | Orphaned SDK-era page; royalties, source code and ActiveX content dropped |
| `/docs/faq/faq_streaming` | [help/faq](#/help/faq) | Orphaned SDK-era page; outdated ports, Flash and nanoMeet content dropped |
| `/docs/faq/faq_WebRTC_devices` | [help/faq](#/help/faq) | v5-era Webcaster answers; see webcaster/guides |
| `/docs/faq/faq_WebRTC_general` | [help/faq](#/help/faq) |  |
| `/docs/nanoplayer/nanoplayer_api` | [player/config](#/player/config) | Also events & methods: player/events-errors |
| `/docs/nanoplayer/nanoplayer_api_errors` | [player/events-errors](#/player/events-errors) |  |
| `/docs/nanoplayer/nanoplayer_api_v4` | [player/migration](#/player/migration) | Player v4 API (legacy) |
| `/docs/nanoplayer/nanoplayer_autoplay` | [player/features](#/player/features) |  |
| `/docs/nanoplayer/nanoplayer_blogposts` | removed | Link-only page to blog search; redirect to player/overview |
| `/docs/nanoplayer/nanoplayer_embed_detailed` | [play/embed](#/play/embed) |  |
| `/docs/nanoplayer/nanoplayer_faq` | [help/faq](#/help/faq) | Was a pointer page |
| `/docs/nanoplayer/nanoplayer_feature_audio_session_handling` | [player/features](#/player/features) |  |
| `/docs/nanoplayer/nanoplayer_feature_customization` | [player/features](#/player/features) |  |
| `/docs/nanoplayer/nanoplayer_feature_domain_configuration` | [player/config](#/player/config) | Domain settings (baseDomain, serverDomain, apiurl) |
| `/docs/nanoplayer/nanoplayer_feature_fast_start` | [player/features](#/player/features) |  |
| `/docs/nanoplayer/nanoplayer_feature_fullscreen_api` | [player/features](#/player/features) |  |
| `/docs/nanoplayer/nanoplayer_feature_latency_control_modes` | [play/latency](#/play/latency) |  |
| `/docs/nanoplayer/nanoplayer_feature_live_plus_replay` | [exp/replay](#/exp/replay) |  |
| `/docs/nanoplayer/nanoplayer_feature_media_error_recovery` | [player/features](#/player/features) |  |
| `/docs/nanoplayer/nanoplayer_feature_moq` | [play/technologies](#/play/technologies) |  |
| `/docs/nanoplayer/nanoplayer_feature_reconnect_timeouts` | [player/features](#/player/features) |  |
| `/docs/nanoplayer/nanoplayer_feature_security_sts` | [protect/tokens](#/protect/tokens) | STS tokens |
| `/docs/nanoplayer/nanoplayer_feature_source_defaults` | [player/config](#/player/config) |  |
| `/docs/nanoplayer/nanoplayer_feature_stream_group_configuration` | [process/stream-groups](#/process/stream-groups) | Player-side group config |
| `/docs/nanoplayer/nanoplayer_feature_stream_switching` | [player/features](#/player/features) |  |
| `/docs/nanoplayer/nanoplayer_feature_video_access_and_processing` | [player/features](#/player/features) |  |
| `/docs/nanoplayer/nanoplayer_getting_started` | [player/overview](#/player/overview) |  |
| `/docs/nanoplayer/nanoplayer_iframe` | [player/features](#/player/features) | iframe embedding |
| `/docs/nanoplayer/nanoplayer_introduction` | [player/overview](#/player/overview) |  |
| `/docs/nanoplayer/nanoplayer_player_metrics` | [player/config](#/player/config) | Metrics settings |
| `/docs/nanoplayer/nanoplayer_release_history` | [help/releases](#/help/releases) | Summarised |
| `/docs/nanoplayer/nanoplayer_release_latest` | [help/releases](#/help/releases) |  |
| `/docs/nanoplayer/nanoplayer_release_latest_v4` | [help/releases](#/help/releases) | Player v4 (legacy) |
| `/docs/nanoplayer/nanoplayer_security_jwt` | [protect/tokens](#/protect/tokens) |  |
| `/docs/nanoplayer/nanoplayer_supported_browsers` | [player/browsers](#/player/browsers) |  |
| `/docs/nanoplayer/nanoplayer_token_security` | [protect/tokens](#/protect/tokens) |  |
| `/docs/nanoplayer/nanoplayer_tutorial_how_to_setup_latency_modes` | [play/latency](#/play/latency) |  |
| `/docs/nanoplayer/nanoplayer_tutorial_how_to_setup_player_security` | [protect/tokens](#/protect/tokens) |  |
| `/docs/nanoplayer/nanoplayer_update_source` | [player/features](#/player/features) | updateSource / stream switching |
| `/docs/nanoplayer/nanoplayer_v5_migration_guide` | [player/migration](#/player/migration) |  |
| `/docs/nanoplayer/nanoplayer_webview` | [player/features](#/player/features) |  |
| `/docs/nanostudio/chroma_key_getting_started` | [studio/chroma-start](#/studio/chroma-start) |  |
| `/docs/nanostudio/chroma_key_outputs` | [studio/chroma-outputs](#/studio/chroma-outputs) |  |
| `/docs/nanostudio/chroma_key_troubleshooting` | [studio/chroma-troubleshooting](#/studio/chroma-troubleshooting) |  |
| `/docs/nanostudio/chroma_key_tuning` | [studio/chroma-tuning](#/studio/chroma-tuning) |  |
| `/docs/nanostudio/nanostudio_overview` | [studio/overview](#/studio/overview) |  |
| `/docs/realtime-api/realtime_api_introduction` | [api/realtime](#/api/realtime) |  |
| `/docs/realtime-api/realtime_api_recording` | [exp/recording](#/exp/recording) |  |
| `/docs/realtime-api/realtime_api_switching` | [exp/multi-camera](#/exp/multi-camera) |  |
| `/docs/realtime-api/realtime_api_switching_reference` | [api/realtime](#/api/realtime) |  |
| `/docs/samples` | [tools/builder-hub](#/tools/builder-hub) | Old sample links outdated; demos live in the Builder Hub |
| `/docs/tutorial/getting_started` | removed | Empty "Video Tutorials" page; redirect to gs/quickstart |
| `/docs/webrtc-v5/nanostream_webrtc_api` | [webcaster/api](#/webcaster/api) | Webcaster v5 (deprecated); v6 equivalent |
| `/docs/webrtc-v5/nanostream_webrtc_audio_video_only` | [webcaster/guides](#/webcaster/guides) | Webcaster v5 (deprecated); v6 equivalent |
| `/docs/webrtc-v5/nanostream_webrtc_demos` | [webcaster/overview](#/webcaster/overview) | Webcaster v5 (deprecated); v6 equivalent |
| `/docs/webrtc-v5/nanostream_webrtc_device_selection` | [webcaster/guides](#/webcaster/guides) | Webcaster v5 (deprecated); v6 equivalent |
| `/docs/webrtc-v5/nanostream_webrtc_getting_started` | [webcaster/overview](#/webcaster/overview) | Webcaster v5 (deprecated); v6 equivalent |
| `/docs/webrtc-v5/nanostream_webrtc_introduction` | [webcaster/overview](#/webcaster/overview) | Webcaster v5 (deprecated); v6 equivalent |
| `/docs/webrtc-v5/nanostream_webrtc_multiple_webcasts` | [webcaster/guides](#/webcaster/guides) | Webcaster v5 (deprecated); v6 equivalent |
| `/docs/webrtc-v5/nanostream_webrtc_quality` | [webcaster/guides](#/webcaster/guides) | Webcaster v5 (deprecated); v6 equivalent |
| `/docs/webrtc-v5/nanostream_webrtc_reconnect` | [webcaster/guides](#/webcaster/guides) | Webcaster v5 (deprecated); v6 equivalent |
| `/docs/webrtc-v5/nanostream_webrtc_screen_sharing` | [webcaster/guides](#/webcaster/guides) | Webcaster v5 (deprecated); v6 equivalent |
| `/docs/webrtc-v5/nanostream_webrtc_secure_ingest` | [ingest/security](#/ingest/security) | Webcaster v5 (deprecated); v6 equivalent |
| `/docs/webrtc-v5/nanostream_webrtc_set_mediastream` | [webcaster/guides](#/webcaster/guides) | Webcaster v5 (deprecated); v6 equivalent |
| `/docs/webrtc-v5/nanostream_webrtc_speech_music` | [webcaster/guides](#/webcaster/guides) | Webcaster v5 (deprecated); v6 equivalent |
| `/docs/webrtc-v5/nanostream_webrtc_stats_and_metrics` | [webcaster/guides](#/webcaster/guides) | Webcaster v5 (deprecated); v6 equivalent |
| `/docs/webrtc-v5/nanostream_webrtc_support` | [help/support](#/help/support) | Webcaster v5 (deprecated); v6 equivalent |
| `/docs/webrtc/migration_guide_v6` | [webcaster/api](#/webcaster/api) | v5 → v6 migration |
| `/docs/webrtc/nanostream_webrtc_api` | [webcaster/api](#/webcaster/api) |  |
| `/docs/webrtc/nanostream_webrtc_audio_video_only` | [webcaster/guides](#/webcaster/guides) |  |
| `/docs/webrtc/nanostream_webrtc_demos` | [webcaster/overview](#/webcaster/overview) |  |
| `/docs/webrtc/nanostream_webrtc_device_selection` | [webcaster/guides](#/webcaster/guides) |  |
| `/docs/webrtc/nanostream_webrtc_faq` | [help/faq](#/help/faq) |  |
| `/docs/webrtc/nanostream_webrtc_getting_started` | [webcaster/overview](#/webcaster/overview) |  |
| `/docs/webrtc/nanostream_webrtc_input_sources` | [webcaster/guides](#/webcaster/guides) |  |
| `/docs/webrtc/nanostream_webrtc_introduction` | [webcaster/overview](#/webcaster/overview) |  |
| `/docs/webrtc/nanostream_webrtc_multiple_webcasts` | [webcaster/guides](#/webcaster/guides) |  |
| `/docs/webrtc/nanostream_webrtc_quality` | [webcaster/guides](#/webcaster/guides) |  |
| `/docs/webrtc/nanostream_webrtc_reconnect` | [webcaster/guides](#/webcaster/guides) |  |
| `/docs/webrtc/nanostream_webrtc_release_history` | [help/releases](#/help/releases) |  |
| `/docs/webrtc/nanostream_webrtc_release_latest` | [help/releases](#/help/releases) |  |
| `/docs/webrtc/nanostream_webrtc_speech_music` | [webcaster/guides](#/webcaster/guides) |  |
| `/docs/webrtc/nanostream_webrtc_stats_and_metrics` | [webcaster/guides](#/webcaster/guides) |  |
| `/docs/webrtc/nanostream_webrtc_support` | [help/support](#/help/support) |  |
| `/docs/webrtc/nanostream_webrtc_whip_ingest` | [ingest/whip](#/ingest/whip) |  |
| `/` | [gs/welcome](#/gs/welcome) | Docs home |
| `/docs/user_roles` | [tools/users-roles](#/tools/users-roles) | Not in sitemap; currently 404 |

## Next steps

- [Welcome](#/gs/welcome)
- [Legacy & retired docs](#/help/legacy)
- [Release notes](#/help/releases)
