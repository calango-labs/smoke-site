---
title: "ConnectTokenAuthenticator"
description: "Accepts the tokens of ConnectToken.Issue, each once."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Networking`](/reference/smoke-networking/), assembly `Smoke.Networking`, [source](/source/src/Smoke.Networking/ConnectToken.cs)

Accepts the tokens of [`ConnectToken.Issue`](/reference/smoke-networking/connecttoken/), each once.

```csharp
public sealed class ConnectTokenAuthenticator : INetworkAuthenticator, IDisposable
```

It remembers the used tokens until they expire, up to a fixed number. While that memory is full it refuses new tokens. A restart forgets them. It is not thread safe, so give each server thread its own instance and key.

## Constructors

### ConnectTokenAuthenticator(ReadOnlySpan&lt;byte>, uint, int, TimeProvider?)

```csharp
public ConnectTokenAuthenticator(ReadOnlySpan<byte> key, uint protocolId, int capacity = 4096, TimeProvider? time = null)
```

- `key`: The key the backend issues with. It is copied.
- `protocolId`: The game's [`NetworkOptions.ProtocolId`](/reference/smoke-networking/networkoptions/).
- `capacity`: The most unexpired tokens remembered. Size it for the joins in one token lifetime.
- `time`: The clock that expiry is checked against.

## Methods

### TryAuthenticate(ReadOnlySpan&lt;byte>, Span&lt;byte>, out NetworkPlayer)

```csharp
public bool TryAuthenticate(ReadOnlySpan<byte> credential, Span<byte> secret, out NetworkPlayer player)
```

Checks a credential. It must not record that the credential was used.

- `credential`: The client's [`ConnectCredentials.Data`](/reference/smoke-networking/connectcredentials/), at most 1024 bytes.
- `secret`: [`ConnectCredentials.SecretSize`](/reference/smoke-networking/connectcredentials/) zero bytes. Write the client's [`ConnectCredentials.Secret`](/reference/smoke-networking/connectcredentials/) here, or leave them when the client has none.
- `player`: Who the client is.
- Returns: False to refuse the client.

### Admit(ReadOnlySpan&lt;byte>)

```csharp
public bool Admit(ReadOnlySpan<byte> credential)
```

Admits a client that passed [`INetworkAuthenticator.TryAuthenticate`](/reference/smoke-networking/inetworkauthenticator/) and proved that it holds the secret. A credential that may be used only once is recorded here.

- Returns: False to refuse the client.

### Dispose()

```csharp
public void Dispose()
```

Clears the key.

## Related types

[`INetworkAuthenticator`](/reference/smoke-networking/inetworkauthenticator/), [`NetworkPlayer`](/reference/smoke-networking/networkplayer/)
