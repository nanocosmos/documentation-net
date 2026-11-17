---
id: tools/users-roles
title: Organisation, users & roles
description: The three user roles and exactly what each may do, plus how to invite users, change roles, reset tokens and remove users.
updated: 2026-11-17
---

Every user belongs to an organisation and has one role. The role decides what the user may do, in the nanoStream Dashboard, the Builder Hub and the APIs alike. This page is the single reference for roles and permissions (role-based access control, RBAC), and shows how to manage users.

## The three roles

| Role | Typical user | In short |
|---|---|---|
| `nanoAdmin` | Administrator | Full control of the organisation, including users, roles, the API key, webhooks, and stopping, locking or deleting streams. The only role with access to user management and the API key. |
| `nanoUser` | Operator | Creates and runs streams day to day, but can't make changes that could disrupt operations, such as stopping or deleting streams or changing critical settings. |
| `nanoReadOnly` | Observer | Reads stream configuration, stream states, metrics and alerts. Changes nothing. |

The Builder Hub shows the same roles as **Admin**, **User** and **Read-only**. Give each person the lowest role that covers their work.

## Permissions by role

✓ = allowed, — = not allowed.

| Area | Capability | `nanoAdmin` | `nanoUser` | `nanoReadOnly` |
|---|---|:---:|:---:|:---:|
| API access | Get the organisation API key | ✓ | — | — |
| API access | Get the player key | ✓ | ✓ | ✓ |
| API access | Get a user API token (access token) | ✓ | ✓ | ✓ |
| Webhooks | Set a custom webhook | ✓ | — | — |
| Users | List users | ✓ | ✓ | — |
| Users | Create or invite users | ✓ | — | — |
| Users | Edit a user's role | ✓ | — | — |
| Users | Reset a user's API tokens | ✓ | — | — |
| Users | Delete users | ✓ | — | — |
| Streams | List and read streams | ✓ | ✓ | ✓ |
| Streams | Create streams | ✓ | ✓ | — |
| Streams | Stop a stream | ✓ | — | — |
| Streams | Lock and unlock a stream | ✓ | — | — |
| Streams | Delete a stream | ✓ | — | — |
| Tags | Read tags | ✓ | ✓ | ✓ |
| Tags | Create and edit tags | ✓ | ✓ | — |
| Tags | Delete tags | ✓ | — | — |
| Playback & monitoring | Create playback tokens | ✓ | ✓ | — |
| Playback & monitoring | Read metrics and alerts | ✓ | ✓ | ✓ |

Watching a stream needs no role. On an organisation with secure playback, every viewer, logged in or not, needs a valid playback token. See [Playback tokens](#/protect/tokens).

<!-- VERIFY: "Create playback tokens" for nanoUser. The RBAC page (cloud/user_roles) says nanoUser ✓, but the Builder Hub docs say nanoUser "can't create playback tokens with the Cloud Token Service", and cloud_getting_started says the token "can only be created in the dashboard or API by an nanoAdmin". Confirm with the bintu/token-service team. -->

> [!NOTE]
> Users who existed before roles were introduced (bintu API v1.23.0.0, Q3 2024) kept their permissions as `nanoAdmin`. Review them and lower roles where you can.

## Manage users in the Dashboard

User management is in the [nanoStream Dashboard](#/tools/dashboard) and needs `nanoAdmin`. Open [dashboard.nanostream.cloud/organisation/users](https://dashboard.nanostream.cloud/organisation/users), or the profile icon › organisation › **User Management**.

The user list shows each user's **Permission Level**, **Email**, **Token Key**, **Created At** (UTC) and quick actions. Filter it by role. In the Builder Hub, the account page shows the same users with their role, read-only.

![User Management in the nanoStream Dashboard: the role filter, the Invite new user button and the user list with Permission Level, Email, Token Key, Created at and quick actions](https://docs.nanocosmos.net/assets/images/user-management-769780a9fb0820b652f9c89ffb1990ee.png "User Management lists every user in your organisation with their role; invite, reset and delete from here.")

<!-- VERIFY: the Dashboard docs mention filtering by "any custom roles you have defined"; no other source documents custom roles. Confirm whether custom roles exist before mentioning them. -->

### Invite a user

1. Click **Invite New User** (on the User Management tab or in the profile menu).
2. Choose the invitee's role. The permissions of that role are shown below the selector.
3. Click **Generate New Invite Token**.
4. Send the generated link to the person.

The invitee opens the link, creates their login and confirms their email. After signing in, they are a member of your organisation with the role you chose.

### Change a user's role

1. Click the user, then **Update Permission**.
2. Select the new role and review its permissions.
3. Click **Confirm**.

The change applies immediately: the user can't act outside the new role, even while still signed in. The Dashboard may take a moment to show the change because of caching. Changing a role also invalidates the user's existing API tokens.

### Reset a user's tokens

If a user's access token may have leaked, click the user, then **Reset User Token**, and confirm. This renews the user's token key and invalidates every API token (bintu token) of that user.

### Delete a user

Click the user, then **Delete User**, and confirm. The user's API tokens stop working.

> [!IMPORTANT]
> Resetting tokens, changing a role or deleting a user does **not** revoke playback tokens that user created. Those stay valid until they expire. To cut viewers off at once, use [token revocation](#/protect/revocation).

## Manage roles through the API

The same actions are available in the [nanoStream REST API](#/api/rest) (bintu API):

| Method and route | What it does | Roles |
|---|---|---|
| `PUT /user/permission` | Change a user's role | `nanoAdmin` |
| `PUT /user/tokenkey` | Renew a user's token key, invalidating their API tokens | `nanoAdmin` |
| `GET /permission` | The endpoints a given role may call | `nanoAdmin` |
| `GET /permission/list` | The roles and permissions available in your organisation | `nanoAdmin`, `nanoUser` |
| `GET /user` | Users with their roles | `nanoAdmin`, `nanoUser` |

Create expiring, user-bound access tokens for services and scripts instead of using the static API key. See [APIs & SDKs overview](#/api/overview).

## Good practice

- Keep the number of `nanoAdmin` users small; the API key comes with that role.
- Give operators `nanoUser` and people who only watch numbers `nanoReadOnly`.
- Use expiring access tokens instead of the API key wherever you can.
- Review users and roles regularly, and remove people who left.

More in [Security best practices](#/protect/best-practices).

## Next steps

- [nanoStream Dashboard](#/tools/dashboard)
- [APIs & SDKs overview](#/api/overview)
- [Security overview](#/protect/overview)
