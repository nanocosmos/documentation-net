---
id: exp/multi-player
title: Multi-Player (several streams on one page)
description: Show several live streams on one page, side by side or as tabs, in the Builder Hub or with several nanoStream Player instances on your own website.
updated: 2026-11-17
---

Multi-Player shows several live streams at once: in a grid, as a list, or as tabs your viewers switch between. Use it for a lobby with several tables or games, a monitoring wall for your own streams, or an event with parallel stages.

## Which feature do you need?

Several features deal with "more than one stream". Pick by who decides what is on screen.

| You want | Use |
|---|---|
| Viewers see several streams at the same time, or pick one from a set | Multi-Player (this page) |
| Your backend cuts between camera angles, and every viewer follows | [Multi-Camera](#/exp/multi-camera) |
| One stream in several qualities, chosen automatically | [Adaptive Bitrate Streaming](#/process/abr) |
| One player that changes to another stream on a click | Stream switching in [Player features](#/player/features) |

## Set it up

In the Builder Hub you try Multi-Player on four streams we run, and watch your own live streams on the **Live wall**. On your own website you build it with several nanoStream Player instances. There is no Dashboard setting for Multi-Player; use the Builder Hub or the API.

:::tabs
@tab Builder Hub
**Who can use it:**

| You are | Multi-Player demo | Live wall |
|---|---|---|
| Guest | Yes, under **Demos › Stream** | Your test streams of this session |
| Free account | Yes, under **Demos › Stream** | Every live stream of your organisation |
| Existing customer | Not in the menu | Every live stream of your organisation |

<!-- VERIFY: the live hub's AUDIENCE map shows the Multi-Player demo to guests and free accounts only. -->

**Try the Multi-Player demo**

1. Open [builder.nanocosmos.net](https://builder.nanocosmos.net) and choose **Demos › Stream › Multi-Player**. No account is needed.
2. Four live streams play in one player, each on its own tab. Switch between the tabs.
3. Use the layout buttons to watch them all together: **2×2**, a **list**, or **tabs**.
4. Use **Play**, **Pause** and **Add Stream** to bring in a stream of your own by its name.

**Learn how it works** sums up what to look for. Signed in, it ends with **Watch your own streams on the Live wall →**.

**Watch your own streams on the Live wall**

1. Sign in, or continue as a guest and create a test stream with Instant Live Stream (see the [Quickstart](#/gs/quickstart)).
2. Open **Streams** in the menu (or your industry's word, for example **Tables**), then the **Live wall** tab. **List** takes you back to the stream list.
3. Every stream that is live right now plays muted, side by side, with its stream name and up to two tags.
4. The wall updates on its own: new live streams are added and finished ones removed, without restarting the players that are still playing. Click **Refresh** to check straight away.

If your organisation has secure playback on, each tile creates its playback token itself and shows *Starting secure playback…* meanwhile.

<!-- VERIFY: the Live wall loads at most 24 live streams (bintu query quantity=24 in the live hub); confirm whether to state this limit. -->

**What you get:** in the demo, a feel for tabbed and grid layouts with several low-latency players in sync; on the Live wall, a monitoring view of everything you have live, without opening each stream.

| Message or problem | What to do |
|---|---|
| *Nothing is live right now.* | Start your encoder, or click **Go live** to open Instant Live Stream. |
| *Sign in or explore as a guest to see your live streams here.* | Choose how to come in first: sign in, create a free account, or continue as a guest. |
| *Secure playback is on, and no playback token could be created.* | Sign out and sign in again with an admin login of your organisation. |
| A tile stays black | The stream has probably just stopped. Finished streams leave the wall at the next update; click **Refresh** to check now. |

@tab API
**Who can use it:** anyone embedding the nanoStream Player on their own website.

On your own website, create one nanoStream Player per stream. Each player needs its own `<div>` and its own `NanoPlayer` instance.

```html
<script src="https://demo.nanocosmos.de/nanoplayer/api/release/nanoplayer.5.min.js"></script>

<div class="grid">
  <div id="player-1"></div>
  <div id="player-2"></div>
  <div id="player-3"></div>
  <div id="player-4"></div>
</div>

<script>
  const streams = ['XXXXX-AAAAA', 'XXXXX-BBBBB', 'XXXXX-CCCCC', 'XXXXX-DDDDD'];

  streams.forEach(function (streamname, i) {
    const player = new NanoPlayer('player-' + (i + 1));
    player.setup({
      source: {
        entries: [{ h5live: { rtmp: { streamname: streamname } } }]
      },
      playback: {
        autoplay: true,
        automute: true   // browsers allow autoplay only when muted
      }
    }).then(function () {
      console.log('player ' + (i + 1) + ' ready');
    }, function (error) {
      console.error('player ' + (i + 1) + ' failed', error);
    });
  });
</script>

<style>
  .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
</style>
```

To play a stream group with ABR in a tile, use `source: { group: { id: '<STREAM_GROUP_ID>' } }` instead of `entries`. For secure streams, add the playback token to each source (`security.jwtoken` on the entry, or `group.security.jwtoken` on a group). See [Playback tokens](#/protect/tokens) and the [Player configuration reference](#/player/config).

<!-- VERIFY: no current docs page describes several NanoPlayer instances on one page or a recommended maximum. The Builder Hub Multi-Player and the multiplayer demo page (internal GitLab host, not linked here) play 1–10 streams by name, and pause off-screen tiles. Confirm a recommended number of simultaneous players and whether to publish the hosted multiplayer page on a public host. -->

**What you get:** a grid of independent players on your page, one per stream.
:::

## Tips for several players

- **Start muted.** Browsers block autoplay with sound. `playback.automute` starts each player muted; let the viewer unmute the one they want to hear.
- **Pause what isn't visible.** Every player uses bandwidth and CPU. Pause or destroy tiles that scroll off screen or sit in a hidden tab: a paused player keeps its connection, `destroy()` closes it.
- **One stream, one tile:** to let a viewer change the stream in a single player instead, use `player.updateSource(...)` with the new source. `player.switchStream(index)` only switches between entries already in the player's source list.
- **Count viewers correctly.** Each open tile is its own playback session in [nanoStream Analytics](#/analytics/metrics).

## Next steps

- [Embed the player on your website](#/play/embed)
- [Player features](#/player/features): stream switching, autoplay, fullscreen
- [Multi-Camera](#/exp/multi-camera): cut between angles for all viewers
- [Playback tokens](#/protect/tokens)

> [!TIP]
> **Try it in the Builder Hub:** open **Multi-Player** to watch several streams together, or the **Live wall** for every stream of yours that is live. [Start for Free](https://builder.nanocosmos.net)
