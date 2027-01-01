---
title: "NetworkOptions"
description: "Settings shared by a NetworkServer and its NetworkClients."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Networking`](/reference/smoke-networking/), assembly `Smoke.Networking`, [source](/source/src/Smoke.Networking/NetworkOptions.cs)

Settings shared by a [`NetworkServer`](/reference/smoke-networking/networkserver/) and its [`NetworkClient`](/reference/smoke-networking/networkclient/)s.

```csharp
public sealed class NetworkOptions
```

Traffic is always encrypted. Players are authenticated by an [`INetworkAuthenticator`](/reference/smoke-networking/inetworkauthenticator/), and a server by [`ConnectCredentials`](/reference/smoke-networking/connectcredentials/). Without either, anyone who knows the protocol can connect.

## Constructors

```csharp
public NetworkOptions()
```

## Fields

### MaxDatagramSize

```csharp
public const int MaxDatagramSize = 1200
```

The largest datagram sent, which every [`IDatagramTransport`](/reference/smoke-networking/idatagramtransport/) has to carry.

### MaxUnreliableMessageSize

```csharp
public const int MaxUnreliableMessageSize = 1175
```

The largest unreliable message, which always travels in one datagram.

### MaxReliableMessageSize

```csharp
public const int MaxReliableMessageSize = 65536
```

The largest reliable message. The transport splits it into datagrams.

## Properties

### ProtocolId

```csharp
public required uint ProtocolId { get; init; }
```

Identifies the game. The server ignores datagrams that carry another value.

### ProtocolVersion

```csharp
public ushort ProtocolVersion { get; init; }
```

The game's message format. The server denies clients that use another version.

### MaxClients

```csharp
public int MaxClients { get; init; }
```

The number of clients a server accepts, from 1 to 256.

### HeartbeatInterval

```csharp
public TimeSpan HeartbeatInterval { get; init; }
```

The time between keep-alive datagrams, which also measure the round trip time.

### Timeout

```csharp
public TimeSpan Timeout { get; init; }
```

The silence after which a connection, or a connection attempt, is dropped.
