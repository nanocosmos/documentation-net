---
id: protect/guardian
title: nanoStream Guardian
description: Block viewer IPs, IP ranges and referrer domains, or allow only your own sites, from nanoStream Analytics or the Guardian API.
updated: 2026-11-17
---

nanoStream Guardian (Guardian) is a real-time protection layer for your organisation. It blocks viewers by IP address or IP range, blocks or allows websites by referrer domain, and lets you act from nanoStream Analytics with one click or automate it through the Guardian API. Use it to stop illegal restreaming, unauthorised embedding and abusive traffic while a stream is live.

::video[Protect your streams with nanoStream Guardian: IP and referrer blocking](https://www.youtube.com/watch?v=MVaIqxy3nQU)

## When to use Guardian

- A stream appears on a site that isn't yours
- One IP or subnet opens hundreds of connections or reconnects in a loop
- Traffic comes from data centres or VPN networks instead of residential ISPs
- You want playback only from your own domains

Guardian is reactive: it removes who shouldn't be there. Playback tokens are preventive: they decide who gets in. Use both. See [Playback tokens](#/protect/tokens).

## What you can block or allow

| Rule | Example | Effect | Duration |
|---|---|---|---|
| Single IP | `203.0.113.1` | Blocks one viewer | 24 hours, then expires automatically |
| CIDR range | `203.0.113.0/24` | Blocks every address in the range (here 256 addresses) | 24 hours, then expires automatically |
| Referrer domain (deny) | `bad-stream-site.com` | Blocks playback embedded on that website | Until you remove it |
| Referrer domain (allow) | `app.your-domain.com` | Explicitly allows a website | Until you remove it |
| Wildcard referrer deny | `*` | Blocks every website not on your allow list | Until you remove it |

### How rules apply

- Rules apply to your whole organisation, all streams, with no extra configuration.
- New connections from a blocked IP are refused within 6 minutes at most.
- Existing sessions from a blocked IP keep running until the viewer disconnects. To end a session immediately, [revoke its token](#/protect/revocation).
- Every block is logged and visible in nanoStream Analytics.

> [!NOTE]
> Use CIDR ranges (for example `/24` or `/20`) against VPNs, data centres and proxy networks. Blocking a single IP isn't enough when an attacker rotates addresses within the same network.

### Network (ASN) blocking

To block an entire network or data centre (for example all of one cloud provider's addresses in a region), send the ASN to [support](#/help/support). ASN blocking is applied by nanocosmos across the infrastructure.

### Country restrictions

Restricting playback to or from specific countries isn't a self-service Guardian rule. If you need territory-based restrictions (rights windows, market exclusivity, VPN handling), [contact us](https://www.nanocosmos.net/contact/) with the territories and your requirements.

<!-- VERIFY: internal sources disagree whether Guardian offers geographic restrictions. Public docs list only IP, CIDR, referrer and (via support) ASN rules. Page title in the IA says "geo restrictions"; confirm current capability before stating more. -->

## Use Guardian in nanoStream Analytics

Sign in at https://metrics.nanostream.cloud with your nanoStream Dashboard login.

| View | URL | Use it to |
|---|---|---|
| **Guardian** (by IP) | https://metrics.nanostream.cloud/streamGuard?misTerm=ip | Analyse activity per IP and block IPs with one click |
| **Guardian** (by playback token) | https://metrics.nanostream.cloud/streamGuard?misTerm=jwtoken | Analyse activity per token and revoke tokens |
| **Breakdown** | https://metrics.nanostream.cloud/breakdown | Analyse traffic and block IPs or referrers with one click |

### Block an IP from the Guardian view

1. Open the **Guardian** tab and set the time range (UTC). A 1-day window gives a health check; 3 hours or less isolates an anomaly.
2. Filter by **Stream**, **Tag**, **IP**, **JTI** (token ID), **Referrer**, **Country**, **Provider** or **User**. Pasted filters apply automatically.
3. Choose whether the analysis is based on **IP** or **Playback Token**. Optionally switch on max concurrency (slower).
4. Click a row to open its breakdown: top providers, countries, referrers, browser agents and the streams accessed.
5. Click the block button, add a comment explaining why, and confirm. The state column shows which IPs are blocked and which tokens are revoked.

Export the current table as CSV with the export button.

![Guardian details dialog for one IP address with the Block IP button, a comment field, top providers, countries, referrers and streams](https://docs.nanocosmos.net/assets/images/analytics-guardian-table-ip-details-a4f126f73bb550dd1454809fcce2c063.png "The details of one IP: check where it plays from and what it watches, then block it with a comment. The block reaches new connections within minutes and lifts after 24 hours.")

### Block a referrer from the Breakdown view

1. Open **Breakdown** and find the unknown website in the referrer data.
2. Click the referrer block button next to it.

## Use the Guardian API

Base URL: `https://guardian.nanostream.cloud`. API reference: https://guardian.nanostream.cloud/docs/

Authenticate with an access token in `X-BINTU-TOKEN` (recommended) or the organisation API key in `X-BINTU-APIKEY`.

<!-- VERIFY: if a scoped access token is used, it likely needs "guardian" in its aud claim (aud values documented for POST /bintu/token include guardian). -->

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/ip` | Add an IP or CIDR range to the allow or deny list |
| `PUT` | `/ip` | Update an IP rule (with `upsert: true`, create it if missing) |
| `DELETE` | `/ip` | Remove an IP rule |
| `GET` | `/ip` | List all IP rules |
| `POST` | `/referer` | Add a referrer domain to the allow or deny list |
| `PUT` | `/referer` | Update a referrer rule (with `upsert: true`, create it if missing) |
| `DELETE` | `/referer` | Remove a referrer rule |
| `GET` | `/referer` | List all referrer rules |

> [!NOTE]
> The endpoint is spelled `/referer` (one "r", as in the HTTP header). Older docs showed `/referrer` in one example; that path is wrong.

### Block a single IP (24 hours)

```bash
curl -X POST 'https://guardian.nanostream.cloud/ip' \
  -H 'Content-Type: application/json' \
  -H 'X-BINTU-TOKEN: <YOUR_BINTU_TOKEN>' \
  -d '{
    "ip": "203.0.113.1",
    "type": "deny",
    "tag": "Blocking malicious user IP"
  }'
```

### Block a CIDR range

```bash
curl -X POST 'https://guardian.nanostream.cloud/ip' \
  -H 'Content-Type: application/json' \
  -H 'X-BINTU-TOKEN: <YOUR_BINTU_TOKEN>' \
  -d '{
    "ip": "203.0.113.0/24",
    "type": "deny",
    "tag": "Suspicious subnet"
  }'
```

| Field | Required | Description |
|---|---|---|
| `ip` | Yes | IPv4 address or CIDR range |
| `type` | Yes | `deny` or `allow` |
| `tag` | No | Why you added the rule |

### Block a referrer domain

```bash
curl -X POST 'https://guardian.nanostream.cloud/referer' \
  -H 'Content-Type: application/json' \
  -H 'X-BINTU-TOKEN: <YOUR_BINTU_TOKEN>' \
  -d '{
    "domain": "bad-stream-site.com",
    "type": "deny",
    "info": "Domain replicating 3 streams on 24/02"
  }'
```

| Field | Required | Description |
|---|---|---|
| `domain` | Yes | Fully qualified domain name, or `*` for all domains |
| `type` | Yes | `deny` or `allow` |
| `info` | No | Why you added the rule |

### Allow only your own websites

Instead of chasing new restreaming sites, deny all domains by default and allow only yours.

1. Allow each of your domains first:

   ```bash
   curl -X POST 'https://guardian.nanostream.cloud/referer' \
     -H 'Content-Type: application/json' \
     -H 'X-BINTU-TOKEN: <YOUR_BINTU_TOKEN>' \
     -d '{"domain": "app.your-domain.com", "type": "allow"}'
   ```

2. Then deny everything else:

   ```bash
   curl -X POST 'https://guardian.nanostream.cloud/referer' \
     -H 'Content-Type: application/json' \
     -H 'X-BINTU-TOKEN: <YOUR_BINTU_TOKEN>' \
     -d '{"domain": "*", "type": "deny"}'
   ```

> [!WARNING]
> A wildcard deny blocks every website that isn't on your allow list, across the whole organisation. Add all domains you need (including staging and partner sites) before you enable it, or you block legitimate viewers. Referrers can be spoofed by relay servers, so combine this with IP-restricted tokens.

### Remove a rule

```bash
curl -X DELETE 'https://guardian.nanostream.cloud/referer' \
  -H 'Content-Type: application/json' \
  -H 'X-BINTU-TOKEN: <YOUR_BINTU_TOKEN>' \
  -d '{"domain": "bad-stream-site.com"}'
```

For IPs, send `{"ip": "203.0.113.1", "type": "deny"}` to `DELETE /ip`.

### Ingest IP allow list

The Guardian API also has `/ingest` endpoints to maintain an allow list of IPs that may publish streams. See [Ingest security](#/ingest/security).

<!-- VERIFY: /ingest (POST/PUT/DELETE/GET, "Add an Ingest IP to your organisation to restrict access for ingest") is in the Guardian OpenAPI spec 1.4.2 but not in any docs page; support references describe ingest IP restriction as a support-run webhook service. Confirm it is customer-usable before documenting further. -->

## Best practices

- **Tag every rule** (`"tag": "suspected restreaming"`, `"VPN subnet"`, `"DDoS spike during event"`) so your team knows why it exists.
- **Automate** blocks from your backend when your own systems detect token sharing, too many concurrent sessions per user, or paywall abuse.
- **Watch the Breakdown view** during high-value events for geographic spikes, repeated connection attempts, many viewers from one IP, and unknown referrers.
- **Report** unauthorised restreaming sites to [support](#/help/support) for misuse analysis.

## Next steps

- [Token revocation & session control](#/protect/revocation)
- [Security best practices](#/protect/best-practices)
- [nanoStream Analytics overview](#/analytics/overview)
- [Playback tokens](#/protect/tokens)
