---
id: play/technologies
title: "Playback technologies: MOQ, H5Live, HLS & browser support"
description: How the nanoStream Player picks MOQ, H5Live or low-latency HLS for each viewer, and which browsers and devices support which technology.
updated: 2026-11-17
---

The nanoStream Player plays your live streams over one of several delivery technologies. MOQ (Media over QUIC) is the primary one; H5Live is the fallback for browsers and networks where MOQ isn't available. The player chooses automatically, so the same embed code works for every viewer.

## The technologies at a glance

| Technology | Transport | Where it's used | Rendering |
|---|---|---|---|
| **MOQ (Media over QUIC)** | QUIC / HTTP/3 via WebTransport, decoded with WebCodecs | Primary path on browsers that support WebTransport and WebCodecs | `<canvas>` |
| **H5Live (WebSocket / MSE)** | fMP4 over secure WebSocket, played with Media Source Extensions | Fallback on desktop and Android browsers without MOQ | `<video>` |
| **H5Live low-latency HLS** | HTTPS | iOS and iPadOS browsers where MOQ isn't available | `<video>` |
| **H5Live progressive MP4** | HTTPS | Set-top boxes, TV sets and other external players | Native |

All of them deliver ultra-low latency over encrypted connections (HTTPS/TLS). For latency figures and tuning, see [Latency & latency control modes](#/play/latency).

## MOQ (Media over QUIC)

MOQ is the default playback technology since nanoStream Player 5.0. It is built for real-time media and runs on QUIC instead of TCP. That gives you:

- ultra-low latency for interactive use cases such as live betting, auctions and Q&A
- more stable playback on unstable or changing networks, because a lost packet only delays the stream it belongs to
- smoother adaptive bitrate playback on mobile and roaming connections
- prioritisation of video, audio and data within one connection

MOQ is a stable production feature, rolled out globally. It isn't a beta.

> [!NOTE]
> In MOQ mode the player renders into a `<canvas>` element instead of an HTML5 `<video>` element. If your page relies on the video element (custom overlays, `videoId`, video element events), see [Migration & legacy versions](#/player/migration) for your options.

### Configuration

Two `playback` settings control MOQ. Both default to `true`, so you don't need to set anything to use MOQ.

| Key | Type | Default | What it does |
|---|---|---|---|
| `playback.enableMediaOverQuic` | boolean | `true` | Use MOQ when the browser supports it. Set to `false` to force WebSocket/MSE playback. |
| `playback.enableQuicConnectionProbe` | boolean | `true` | Probe WebTransport/QUIC connectivity during setup to decide which technology to use. |

```js
var config = {
    source: { /* ... */ },
    playback: {
        enableMediaOverQuic: true,       // default: true
        enableQuicConnectionProbe: true  // default: true
    }
};
```

Keep both settings at their defaults. They are designed to work as a pair.

### Custom server configuration

If you configure the player with a stream group, a bintu stream ID or `source.defaults.service: 'bintu'`, MOQ works without any extra setup. If you set the `h5live.server` URLs yourself, add a `webtransport` URL to each entry. Without it, that entry plays over WebSocket/MSE.

```js
'server': {
    'websocket': 'wss://bintu-h5live.nanocosmos.de:443/h5live/stream/stream.mp4',
    'hls': 'https://bintu-h5live.nanocosmos.de:443/h5live/http/playlist.m3u8',
    'progressive': 'https://bintu-h5live.nanocosmos.de:443/h5live/http/stream.mp4',
    'webtransport': 'https://bintu-h5live.nanocosmos.de:443/h5live/stream/stream.mp4' // needed for MOQ
}
```

### IETF MOQT compatibility

nanocosmos MOQ playback is intentionally not fully compliant with the IETF MOQT draft, to keep the best real-time experience. IETF MOQT itself is still a draft. MOQT ingest is available on request: [contact us](https://www.nanocosmos.net/contact/).

## H5Live

H5Live is the nanocosmos client-server technology that the nanoStream Player has used since before MOQ. It works without plugins in every full-featured HTML5 browser and operates in several modes:

- **fMP4 over WebSocket with Media Source Extensions (MSE)**: Chrome, Edge, Firefox and other desktop and Android browsers
- **Low-latency HLS**: Safari and other browsers on iOS and iPadOS
- **Progressive MP4**: set-top boxes and TV sets

You don't choose the mode. The player selects it.

> [!NOTE]
> On macOS, Safari uses MSE playback by default. The `playback.allowSafariHlsFallback` option (default `false`) lets the player use H5Live low-latency HLS in Safari on macOS when appropriate.

## How the player chooses

Every time you call `player.setup(config)`, the player runs through these steps:

1. If `enableMediaOverQuic` is `true` and the browser supports WebTransport and WebCodecs, the player probes the QUIC connection (if `enableQuicConnectionProbe` is on).
2. If the probe succeeds, playback runs over MOQ.
3. If MOQ isn't supported, is disabled, or the probe fails (for example because a firewall blocks QUIC), the player falls back to H5Live over WebSocket/MSE.
4. On iOS and iPadOS without MOQ support, the player uses H5Live low-latency HLS.

Your viewers always get the stream. Only the transport changes.

> [!TIP]
> To check whether a problem is specific to MOQ, reproduce it once with `playback.enableMediaOverQuic: false` (or append `&playback.enableMediaOverQuic=false` to the demo player URL). Send the result with your browser and OS versions to [support](#/help/support). Turning MOQ off is a diagnostic step, not a fix: you also give up its latency and stability advantages.

## Browser and device support

This is the browser and device matrix for the nanoStream Player 5.x. MOQ needs the WebTransport and WebCodecs APIs, so it has higher minimum versions than the player itself.

| Platform | Browser | nanoStream Player 5.x (H5Live) | MOQ |
|---|---|---|---|
| Windows, macOS, Linux | Chrome, Edge and other Chromium-based browsers (Opera, Brave …) | Chromium 60+ | Chromium 110+ |
| Windows, macOS | Firefox | 55+ | 130+ |
| Linux | Firefox | 55+ | Not supported, uses H5Live |
| macOS | Safari | 11+ | macOS 26.4+ |
| Android | Chrome, Samsung Internet and other Chromium-based browsers | Chromium 60+ | Chromium 110+ |
| Android | Firefox | 55+ | Not supported, uses H5Live <!-- VERIFY: MOQ support list names Firefox 130+ "on Windows and macOS" only; Android/Linux Firefox assumed to fall back --> |
| iOS, iPadOS | Safari, Chrome, Firefox and other iOS browsers, WebViews | iOS 11+ (H5Live low-latency HLS) | iOS / iPadOS 26.4+ |
| Windows | Legacy Microsoft Edge (EdgeHTML) | 15+ | Not supported |
| Windows | Internet Explorer 11 | Not supported in 5.x (supported up to player 4.x) | Not supported |

<!-- VERIFY: matrix combines the v5 migration guide (base versions), the MOQ feature page (MOQ versions) and the older supported-browsers page (iOS uses H5Live HLS). Confirm whether iOS < 26.4 still uses H5Live low-latency HLS in player 5.x or MSE/ManagedMediaSource on newer iOS. -->

Browser support evolves. If a browser isn't listed, the player's `setup()` call rejects with an error that explains which technology is missing, so you can show your own message:

```js
player.setup(config).then(function (config) {
    console.log('setup success');
}, function (error) {
    console.log(error.message); // e.g. browser doesn't support the required technologies
});
```

### Testing on devices

- Test on real devices. Browser emulation modes (for example device emulation in desktop dev tools) can behave differently and aren't supported.
- Record exact browser, OS and device versions when you report a playback issue. MOQ availability is decided per browser and OS version.
- Some Android vendor browsers ship with features disabled. If a browser lacks Media Source Extensions and MOQ, H5Live WebSocket playback can't run there.

## Native apps and external players

The nanoStream Player is a JavaScript player for browsers and WebViews. For native apps and external players (VLC, set-top boxes), H5Live also offers low-latency MP4 and HLS URLs. These are provided as-is: they don't have the player's buffer and latency control and aren't compatible with every system.

```text
# Low-latency MP4 (all platforms except iOS)
https://bintu-play.nanocosmos.de/h5live/http/stream.mp4?url=rtmp://localhost/play&stream=<STREAM_NAME>

# Low-latency HLS (iOS / iPadOS)
https://bintu-play.nanocosmos.de/h5live/http/playlist.m3u8?url=rtmp://localhost/play&stream=<STREAM_NAME>
```

For token-protected streams, see [Playback tokens](#/protect/tokens#use-tokens-outside-the-javascript-player).

## Playback technology in nanoStream Analytics

nanoStream Analytics reports MOQ playbacks separately from H5Live (WebSocket/MSE) playbacks. In the Analytics dashboard you find them on the **MoQ** page, and the **H5Live** page no longer includes them. In the [Analytics API](#/api/analytics), use the `/v2/moq/*` routes for MOQ views, playing time, latency, startup time, buffering ratio, error codes and stop reasons; the `/v2/h5live/*` routes exclude MOQ.

> [!NOTE]
> nanoStream Player versions before 5.0.11 report the playback path only once the connection is established. The first player loadings of a MOQ playback are then counted on the H5Live page.

## Next steps

- [Latency & latency control modes](#/play/latency)
- [Embed the player on your website](#/play/embed)
- [Global delivery & firewall allowlist](#/play/delivery)
- [Player configuration reference](#/player/config)

> [!TIP]
> **Try it in the Builder Hub:** start an Instant Live Stream and watch it play over MOQ in your browser. [Start for Free](https://builder.nanocosmos.net)
