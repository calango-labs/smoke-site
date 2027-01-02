---
title: "ConnectToken"
description: "Issues connect tokens."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Networking`](/reference/smoke-networking/), assembly `Smoke.Networking`, [source](/source/src/Smoke.Networking/ConnectToken.cs)

Issues connect tokens. A backend that has authenticated a player issues one with a key it shares with the game server, and gives the result to that player over an authenticated, encrypted channel such as HTTPS.

```csharp
public static class ConnectToken
```

A token is a format byte, a random identifier (16 bytes), an expiry (Unix milliseconds, i64) and, encrypted, the player identifier (u64), the client's secret (32 bytes) and the user data. The key of each token is derived from the shared key and the identifier. The protocol identifier is authenticated and not sent.

## Fields

### KeySize

```csharp
public const int KeySize = 32
```

The size of the key shared by the backend and the game server.

### MaxUserDataSize

```csharp
public const int MaxUserDataSize = 512
```

The most user data a token holds.

## Methods

### Issue(ReadOnlySpan&lt;byte>, uint, ulong, DateTimeOffset, ReadOnlySpan&lt;byte>, ReadOnlyMemory&lt;byte>)

```csharp
public static ConnectCredentials Issue(ReadOnlySpan<byte> key, uint protocolId, ulong playerId, DateTimeOffset expires, ReadOnlySpan<byte> userData = default, ReadOnlyMemory<byte> serverPublicKey = default)
```

Creates a token that one client can use once on one server before it expires.

- `key`: The shared key of [`ConnectToken.KeySize`](/reference/smoke-networking/connecttoken/) random bytes. Give each game server its own.
- `protocolId`: The game's [`NetworkOptions.ProtocolId`](/reference/smoke-networking/networkoptions/).
- `playerId`: Becomes [`NetworkPlayer.Id`](/reference/smoke-networking/networkplayer/).
- `expires`: When the server stops accepting the token. Keep it short, such as a minute ahead.
- `userData`: Becomes [`NetworkPlayer.Data`](/reference/smoke-networking/networkplayer/).
- `serverPublicKey`: Copied to the result, to pin the server.
- Returns: The credentials to pass to [`NetworkClient`](/reference/smoke-networking/networkclient/).

## Related types

[`ConnectCredentials`](/reference/smoke-networking/connectcredentials/)
