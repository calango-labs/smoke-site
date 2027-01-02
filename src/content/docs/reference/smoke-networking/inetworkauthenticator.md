---
title: "INetworkAuthenticator"
description: "Decides which clients a NetworkServer accepts."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Networking`](/reference/smoke-networking/), assembly `Smoke.Networking`, [source](/source/src/Smoke.Networking/Security.cs)

Decides which clients a [`NetworkServer`](/reference/smoke-networking/networkserver/) accepts.

```csharp
public interface INetworkAuthenticator
```

The server calls it on its own thread during [`NetworkServer.Update`](/reference/smoke-networking/networkserver/), so it must not block. The credential bytes come from an untrusted client.

## Methods

### TryAuthenticate(ReadOnlySpan&lt;byte>, Span&lt;byte>, out NetworkPlayer)

```csharp
bool TryAuthenticate(ReadOnlySpan<byte> credential, Span<byte> secret, out NetworkPlayer player)
```

Checks a credential. It must not record that the credential was used.

- `credential`: The client's [`ConnectCredentials.Data`](/reference/smoke-networking/connectcredentials/), at most 1024 bytes.
- `secret`: [`ConnectCredentials.SecretSize`](/reference/smoke-networking/connectcredentials/) zero bytes. Write the client's [`ConnectCredentials.Secret`](/reference/smoke-networking/connectcredentials/) here, or leave them when the client has none.
- `player`: Who the client is.
- Returns: False to refuse the client.

### Admit(ReadOnlySpan&lt;byte>)

```csharp
bool Admit(ReadOnlySpan<byte> credential)
```

Admits a client that passed [`INetworkAuthenticator.TryAuthenticate`](/reference/smoke-networking/inetworkauthenticator/) and proved that it holds the secret. A credential that may be used only once is recorded here.

- Returns: False to refuse the client.

## Related types

[`NetworkPlayer`](/reference/smoke-networking/networkplayer/)
