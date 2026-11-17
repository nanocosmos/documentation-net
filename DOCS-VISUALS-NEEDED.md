# Visuals still to produce for the new docs (2026-11-17)

Found missing, or found only with old names, legacy UI or internal data, during the media pass.
Once a file exists, add it to the page with `![alt](url "caption")` or `::video[Title](youtube-url)`.

## Re-export existing diagrams with current names (they say "nanoStream Cloud", "nanoPlayer", "WebRTC.live")
- Real-Time API flow + switching sequence → api/realtime, exp/multi-camera
- Multi-Camera architecture + sequence diagrams → exp/multi-camera
- JWT playback token flow (viewer → your backend → token API → nanoStream Player) → protect/tokens, api/overview
- ABR adaptation infographic → process/abr
- Webcaster workflow (browser → Webcaster → platform → player) → webcaster/overview
- Website "nanoStream 2026 workflow" without the "Sub 500ms Latency" line → ingest/overview or play/delivery

## New screenshots (current UI, clean demo data, no customer names, tokens or internal hosts)
- Builder Hub: entry page, menu, Instant Live Stream (input choice, browser live, encoder settings), Go Live Workflow, Video upload, AI Skills page, question box, Create a playback token, current Home (usage bar "Free account · Traffic this month")
- Builder Hub Analytics boards: My Board, Usage, Performance, Audience, Health
- nanoStream Player 5: default controls, quality menu (Auto + manual), error overlay with code, captions on screen with language tabs
- Webcaster v6: sample page (preview, start/stop, stats), device picker, screen sharing
- Dashboard v5: stream list and code snippets (clean tags, no staging host or JWT), Webhook Config box, tag editor, push URL / restream
- Guardian overview with clean referrer data
- OBS: RTMP setup (Service: Custom) and WHIP output
- Analytics: per-stream Troubleshooting view; metric "?" help without the "500 ms target" text

## New diagrams
- Ingest paths: encoder → RTMP / SRT / WHIP → bintu-stream / bintu-vtrans → delivery (ingest/overview)
- MOQ / H5Live playback path and fallback (play/technologies)
- CDN regions and failover (play/delivery)
- Stream lifecycle states + ingest vs playout names (api/rest)
- Webhook sequence: encoder connects → your endpoint → allow/deny (api/webhooks)
- Live-to-replay timeline (exp/replay); captions channel / overlay flow (exp/captions-api)
- API key → Cloud Token Service → access token → API calls (api/overview)

## Videos to re-record (current ones show "nanoStream Cloud" or the legacy Dashboard)
- OBS setup (old vkQmMIQJl_4) → gs/first-stream
- Analytics tutorial → analytics/dashboard
- Ingest security / webhooks (M_chQzdc5m0, 2022, used on ingest/security for now) → check if it shows the legacy Dashboard

## Check
- tools/builder-hub screenshot still shows the old "Free plan · … of 50 GB" line
- protect/revocation screenshot shows stream group `xpGFs-q8dH0`: replace if it is a real customer group
- process/abr screenshot suggests 720p 2500 / 540p 1200 / 360p 400 kbps; the page's ladder table uses 480p 1,000 kbps
