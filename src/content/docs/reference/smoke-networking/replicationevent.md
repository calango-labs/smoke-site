---
title: "ReplicationEvent"
description: "An entity that appeared or disappeared on a client."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Networking`](/reference/smoke-networking/), assembly `Smoke.Networking`, [source](/source/src/Smoke.Networking/ReplicationTypes.cs)

An entity that appeared or disappeared on a client.

```csharp
public readonly struct ReplicationEvent : IEquatable<ReplicationEvent>
```

## Constructors

### ReplicationEvent(ReplicationEventType, NetworkEntityId, ushort)

```csharp
public ReplicationEvent(ReplicationEventType Type, NetworkEntityId Id, ushort EntityType)
```

An entity that appeared or disappeared on a client.

- `EntityType`: The type the server gave to [`ReplicationServer.Spawn`](/reference/smoke-networking/replicationserver/).

## Properties

### EntityType

```csharp
public ushort EntityType { get; init; }
```

The type the server gave to [`ReplicationServer.Spawn`](/reference/smoke-networking/replicationserver/).

Signatures without a description:

```csharp
public ReplicationEventType Type { get; init; }
public NetworkEntityId Id { get; init; }
```

## Operators

```csharp
public static bool operator !=(ReplicationEvent left, ReplicationEvent right)
public static bool operator ==(ReplicationEvent left, ReplicationEvent right)
```

## Related types

[`NetworkEntityId`](/reference/smoke-networking/networkentityid/), [`ReplicationEventType`](/reference/smoke-networking/replicationeventtype/)
