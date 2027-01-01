---
title: "NetworkPlayer"
description: "Who a connected client is, as the server's INetworkAuthenticator established."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Networking`](/reference/smoke-networking/), assembly `Smoke.Networking`, [source](/source/src/Smoke.Networking/Security.cs)

Who a connected client is, as the server's [`INetworkAuthenticator`](/reference/smoke-networking/inetworkauthenticator/) established.

```csharp
public readonly struct NetworkPlayer : IEquatable<NetworkPlayer>
```

## Constructors

### NetworkPlayer(ulong, ReadOnlyMemory&lt;byte>)

```csharp
public NetworkPlayer(ulong Id, ReadOnlyMemory<byte> Data)
```

Who a connected client is, as the server's [`INetworkAuthenticator`](/reference/smoke-networking/inetworkauthenticator/) established.

- `Id`: The game's player identifier.
- `Data`: Anything else the authenticator vouches for.

## Properties

### Id

```csharp
public ulong Id { get; init; }
```

The game's player identifier.

### Data

```csharp
public ReadOnlyMemory<byte> Data { get; init; }
```

Anything else the authenticator vouches for.

## Operators

```csharp
public static bool operator !=(NetworkPlayer left, NetworkPlayer right)
public static bool operator ==(NetworkPlayer left, NetworkPlayer right)
```
