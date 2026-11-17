---
id: protect/best-practices
title: Security best practices
description: A checklist and backend example for secure live streaming with nanocosmos, covering tokens, credentials, monitoring, response and ingest.
updated: 2026-11-17
---

How you create and manage tokens and credentials decides how hard your streams are to steal. This page gives you the recommended token workflow, a backend example, a monitoring routine and a checklist you can run before every high-value event.

## Recommended token workflow

Keep credentials on your backend and give each viewer a short-lived token bound to their context:

1. The viewer's browser asks your backend for playback.
2. Your backend authenticates the viewer and collects context: the viewer's IP, the requesting domain (`Origin` / `Referer`), and the user ID from your login system.
3. Your backend calls the token service to create a short-lived JWT with those restrictions.
4. Your backend returns the token to the browser.
5. The nanoStream Player plays with the token. nanocosmos only serves the stream if every restriction matches.

> [!NOTE]
> How you get the viewer's IP depends on your backend: the remote address if clients connect directly, or `X-Real-IP` / `X-Forwarded-For` behind a gateway or load balancer. Use the viewer's public IPv4 address; IPv6 viewers reach nanocosmos via NAT64.

## Backend example (Node.js / Express)

The server creates a 30-minute token bound to the viewer's IP and domain:

```js
// server.js
import express from 'express';

const app = express();
app.use(express.json());

function getClientIp(req) {
  const xfwd = req.headers['x-forwarded-for'];
  if (xfwd) return xfwd.split(',')[0].trim();
  return req.socket?.remoteAddress || null;
}

function getClientDomain(req) {
  const ref = req.headers.referer || req.headers.origin;
  try {
    return ref ? new URL(ref).hostname : (req.headers.host?.split(':')[0] || null);
  } catch {
    return null;
  }
}

app.post('/playback-token', async (req, res) => {
  // Authenticate your user here before issuing a token.
  const { groupId } = req.body;
  if (!groupId) return res.status(400).json({ error: 'groupId is required' });

  const payload = {
    groupid: groupId,
    exp: Math.floor(Date.now() / 1000) + 60 * 30, // 30 minutes
    ip: getClientIp(req) || undefined,
    domain: getClientDomain(req) || undefined
  };

  try {
    const resp = await fetch('https://token.nanostream.cloud/api/v1/splay', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-bintu-token': process.env.BINTU_TOKEN // never ship this to the browser
      },
      body: JSON.stringify(payload)
    });
    if (!resp.ok) return res.status(resp.status).json({ error: await resp.text() });

    const data = await resp.json();
    const jwtoken = data?.data?.token;
    if (!jwtoken) return res.status(500).json({ error: 'No JWT in response' });
    return res.json({ jwtoken });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// Listen on IPv4 so the detected client IP is an IPv4 address
app.listen(3000, '0.0.0.0', () => console.log('Token endpoint running on :3000'));
```

The page asks the backend for a token and starts the player with it:

```html
<div id="playerDiv" style="width:100%; max-width:800px; aspect-ratio:16/9;"></div>
<script src="https://demo.nanocosmos.de/nanoplayer/api/release/nanoplayer.5.min.js"></script>
<script>
async function start() {
  const groupId = '<STREAM_GROUP_ID>';

  const res = await fetch('/playback-token', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ groupId })
  });
  const { jwtoken } = await res.json();

  const player = new NanoPlayer('playerDiv');
  player.setup({
    source: {
      group: { id: groupId, security: { jwtoken }, startQuality: 'medium' }
    }
  });
}
start();
</script>
```

Add `user` (your user ID) and `tag` to the payload for traceability, and `revocable: true` for high-value events.

## Checklist

### Tokens

- [ ] Short lifetimes: 5–30 minutes for high-security use, never more than 24 hours in production.
- [ ] Scope each token to one stream or stream group. Avoid organisation-wide tokens in production.
- [ ] Bind tokens to the viewer's IP whenever possible. IP restrictions can't be spoofed; referrers can.
- [ ] Bind tokens to your playback domain.
- [ ] Put a user ID (`user`) in every token, and use `tag` for events or sessions.
- [ ] Make tokens revocable (`"revocable": true`) for high-value events and per-user access.
- [ ] Use `forceDisconnect: true` where access must end at a fixed time.

### Credentials and backend

- [ ] Authenticate to nanocosmos APIs with an expiring access token (`X-BINTU-TOKEN`) rather than the permanent organisation API key (`X-BINTU-APIKEY`). Access tokens are temporary, role-scoped and can be invalidated.
- [ ] Keep every credential on the backend. Never put an API key or access token in client-side JavaScript, mobile apps or anything a user can inspect.
- [ ] Authenticate users before issuing playback tokens.
- [ ] Validate `Origin` / `Referer` and enforce CORS on your token endpoint.
- [ ] Log token issuance and playback attempts.
- [ ] Give people the lowest role they need (`nanoReadOnly` for observers). See [Organisation, users & roles](#/tools/users-roles).

### Monitoring

- [ ] Review the Guardian and Token Guardian views in nanoStream Analytics regularly and during every major event.
- [ ] Watch for traffic from cloud providers and data centres instead of residential ISPs.
- [ ] Investigate tokens used from several IPs or countries, or with missing or unknown referrers.
- [ ] Look for unusually long playback durations and, for user-bound tokens, concurrency above 2.

### Response

- [ ] Revoke compromised tokens. See [Token revocation](#/protect/revocation).
- [ ] Block confirmed malicious IPs, ranges and referrers with [Guardian](#/protect/guardian).
- [ ] Ask support for ASN blocking when attacks come from cloud infrastructure.
- [ ] Report unauthorised restreaming sites to [support](#/help/support).

### Ingest

- [ ] Use RTMPS or SRT (encrypted) in production.
- [ ] Authorise publishing with [webhooks](#/api/webhooks).
- [ ] Treat stream names as secrets; regenerate them if they leak.

## Find misuse: a 10-minute routine

1. Open https://metrics.nanostream.cloud/streamGuard?misTerm=jwtoken and set the time range: 1 day for a health check, 3 hours or less to isolate an anomaly.
2. Look past the top rows. High volume for popular content is normal; unusual duration, many IPs per token or unexpected providers are not.
3. Click a suspicious row to open **Additional details** and check the token's scope (domain, streams). Compare what you see with what the token was meant for.
4. Cross-check in the **Breakdown** view for geography and referrers.
5. Act: revoke the token, block the IP or range, block the referrer.

| Indicator | What it can mean | Could also be |
|---|---|---|
| Several IPs or sessions per token | Token sharing, relay | Token reused by design, viewers behind shared networks |
| Cloud provider in **Top Providers** (e.g. AWS, Google Cloud) | Relay server, bot | Your own monitoring, business partners |
| Unknown referrer domain | Unauthorised embedding | A partner site you forgot to allow |
| Missing referrer (`N/A` or `-`) | Programmatic client (`curl`, server script), typical for relays | Native apps |
| One token in several countries at once | Proxy or VPN network | Travelling users (rare at the same time) |
| Very long playback duration | Relay that must stay connected for the whole event | Long legitimate sessions |
| Concurrency above 2 for a user-bound token | Account sharing, redistribution | |

Treat indicators as starting points, not proof. Judge them against how your own token workflow issues tokens.

## Next steps

- [Playback tokens](#/protect/tokens)
- [Token revocation & session control](#/protect/revocation)
- [nanoStream Guardian](#/protect/guardian)
- [Security overview](#/protect/overview)

> [!TIP]
> **Try it in the Builder Hub:** sign in and open **Manage tokens** to create playback tokens for your own streams, and watch revocation on our demo stream. See the [Builder Hub guide](#/hub/tokens). [Start for Free](https://builder.nanocosmos.net)
