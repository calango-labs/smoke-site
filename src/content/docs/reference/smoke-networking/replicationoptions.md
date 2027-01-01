---
title: "ReplicationOptions"
description: "Settings of a ReplicationServer and its ReplicationClients."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Networking`](/reference/smoke-networking/), assembly `Smoke.Networking`, [source](/source/src/Smoke.Networking/ReplicationOptions.cs)

Settings of a [`ReplicationServer`](/reference/smoke-networking/replicationserver/) and its [`ReplicationClient`](/reference/smoke-networking/replicationclient/)s.

```csharp
public sealed class ReplicationOptions
```

[`ReplicationOptions.MaxEntities`](/reference/smoke-networking/replicationoptions/), [`ReplicationOptions.MaxDataSize`](/reference/smoke-networking/replicationoptions/), [`ReplicationOptions.TickInterval`](/reference/smoke-networking/replicationoptions/) and [`ReplicationOptions.PositionPrecision`](/reference/smoke-networking/replicationoptions/) must be equal on both sides. A server denies a client that differs with [`NetworkDisconnectReason.ConfigurationMismatch`](/reference/smoke-networking/networkdisconnectreason/).

## Constructors

```csharp
public ReplicationOptions()
```

## Properties

### MaxEntities

```csharp
public int MaxEntities { get; init; }
```

The most entities that exist at once, from 1 to 8192.

### MaxDataSize

```csharp
public int MaxDataSize { get; init; }
```

The most game-defined bytes per entity, from 0 to 255.

### TickInterval

```csharp
public TimeSpan TickInterval { get; init; }
```

The time between calls to [`ReplicationServer.Send`](/reference/smoke-networking/replicationserver/).

### PositionPrecision

```csharp
public float PositionPrecision { get; init; }
```

The step positions are rounded to. A coordinate reaches 8 388 607 steps from the origin.

### BytesPerTick

```csharp
public int BytesPerTick { get; init; }
```

The most replication bytes a server sends to one client in a tick, including datagram headers but not resends of reliable data, from 1200 to 65536. Entities that do not fit wait, and the ones that have waited longest go first.

### InterpolationDelay

```csharp
public TimeSpan InterpolationDelay { get; init; }
```

How far behind the server a client shows entities. It must cover the tick interval, the jitter of the link and the loss to be hidden.
