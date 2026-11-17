---
id: help/network
title: Network diagnostics
description: Collect ping, traceroute, mtr and DNS results for nanocosmos ingest and playback hosts, read the basics, and send them to support.
updated: 2026-11-17
---

When ingest drops, playback buffers for some viewers only, or one location behaves differently from the others, the network path is a likely suspect. This page shows you how to collect a few standard measurements to the nanocosmos hosts and send them to support, so the team can see where along the path the problem starts.

## When to run diagnostics

Run these tests when:

- the encoder disconnects or reconnects repeatedly, but its settings are correct
- several streams from the same location buffer while streams from elsewhere are fine
- viewers in one network, company or region have problems that others don't
- support asks you for network data

Run the tests **from the machine or network that has the problem**: the encoder's network for ingest problems, an affected viewer's network for playback problems. If you can, run them while the problem is happening.

## Which hosts to test

| Problem | Host to test |
|---|---|
| RTMP ingest (passthrough) | `bintu-stream.nanocosmos.de` |
| RTMP ingest (with transcoding) | `bintu-vtrans.nanocosmos.de` |
| SRT ingest | `bintu-srt.nanocosmos.de` |
| Playback | `bintu-play.nanocosmos.de` |

These hostnames are geo-load-balanced: each one resolves to a nearby edge, so the result from your location can differ from someone else's. That's expected.

## Quick commands

If you only run one thing, run a report-mode trace to the ingest and playback hosts:

```bash
mtr -r bintu-stream.nanocosmos.de
mtr -r bintu-play.nanocosmos.de
```

If `mtr` isn't installed, use `ping` and `traceroute` instead (on Windows: `ping` and `tracert`):

```bash
ping -c 20 bintu-stream.nanocosmos.de
traceroute bintu-stream.nanocosmos.de
```

## The tools

| Tool | What it shows | Available on |
|---|---|---|
| `ping` | Whether a host answers, round-trip time and packet loss | All systems |
| `traceroute` / `tracert` | The route to the host, hop by hop | All systems (`tracert` on Windows) |
| `mtr` | Route plus repeated loss and timing per hop | Linux, macOS (install it); Windows needs a separate tool |
| `dig` / `nslookup` | Which address a hostname resolves to | `dig` on Linux and macOS; `nslookup` on all systems |

### ping

`ping` sends small test packets and measures how long each answer takes. Stop it with **Ctrl+C** (or use `-c 20` on Linux and macOS, `-n 20` on Windows) to get a summary.

Look at two things in the summary:

- **Packet loss.** It should be 0%. Even a small loss can cause visible problems in a live stream. Loss already at this stage usually points to the local network, Wi-Fi, router or internet provider.
- **Spread between minimum and maximum.** A large spread means jitter, which can cause unstable ingest and buffering.

### traceroute

`traceroute` (`tracert` on Windows) lists every router between you and the host, with the time to each one. Use it to see where along the route delays start.

Rows of `* * *` are normal for routers that don't answer trace requests. A hop is only worth attention when the higher latency or loss starts there **and continues on every hop after it**.

### mtr

`mtr` combines `ping` and `traceroute`: it traces the route and keeps measuring every hop, so you see loss and jitter over time instead of a single snapshot. The `-r` option runs a fixed number of rounds and prints a report you can copy.

<!-- VERIFY: the old docs had a long mtr guide (/docs/cloud/network-diagnostics-mtr) that is pending a legal check and was not ported. Decide whether to add install steps per OS and a recommended Windows mtr alternative, written originally. -->

A rough guide to reading the report:

| What you see | Where the problem probably is |
|---|---|
| Loss starting at the first hop | Your own network: Wi-Fi, router, local firewall |
| Loss starting in the next few hops | Your internet provider |
| Loss only on one middle hop, not after it | Usually harmless: that router limits answers to test traffic |
| Loss starting at one hop and continuing to the end | The network segment at that hop |
| High standard deviation (`StDev`) | Jitter, which hurts live streaming |

You don't need to interpret the results yourself. Sending the full output is enough.

### dig and nslookup

Because nanocosmos hostnames are geo-load-balanced, a DNS lookup shows which edge your network is sent to. This helps support spot an unexpected region, a stale DNS cache, or a local override such as an entry in the `hosts` file.

```bash
dig bintu-play.nanocosmos.de
```

On Windows:

```bash
nslookup bintu-play.nanocosmos.de
```

## Firewalls and corporate networks

If a firewall sits between you and nanocosmos, allow traffic by domain name, not IP address. IP addresses behind the hostnames change, and no static IP list is available. SRT needs outbound UDP, which many firewalls block by default. See [Global delivery & nanoStream CDN](#/play/delivery) for the domains and ports.

## Send the results to support

Include:

- the exact commands you ran
- the full, unedited output
- where you ran them: country or region, and whether it's the encoder or a viewer network
- the date and time of the test, with time zone
- the stream name(s) and organisation the problem relates to

Long outputs are easier to read as a text file attachment or a link to a paste service than pasted into a message, because formatting survives. Send them through the support form at https://www.nanocosmos.net/support or attach them to your existing support case. See [Get support](#/help/support).

## Next steps

- [Troubleshooting](#/help/troubleshooting)
- [Get support](#/help/support)
- [Global delivery & nanoStream CDN](#/play/delivery)
- [Ingest overview](#/ingest/overview)
