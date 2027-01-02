---
title: "NetworkEntityState"
description: "The newest state a client received for an entity, without interpolation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Networking`](/reference/smoke-networking/), assembly `Smoke.Networking`, [source](/source/src/Smoke.Networking/ReplicationTypes.cs)

The newest state a client received for an entity, without interpolation.

```csharp
public readonly struct NetworkEntityState : IEquatable<NetworkEntityState>
```

## Constructors

### NetworkEntityState(ushort, Vector3, Quaternion, uint)

```csharp
public NetworkEntityState(ushort EntityType, Vector3 Position, Quaternion Orientation, uint Tick)
```

The newest state a client received for an entity, without interpolation.

- `Tick`: The server tick of the newest data received for this entity.

## Properties

### Tick

```csharp
public uint Tick { get; init; }
```

The server tick of the newest data received for this entity.

Signatures without a description:

```csharp
public ushort EntityType { get; init; }
public Vector3 Position { get; init; }
public Quaternion Orientation { get; init; }
```

## Operators

```csharp
public static bool operator !=(NetworkEntityState left, NetworkEntityState right)
public static bool operator ==(NetworkEntityState left, NetworkEntityState right)
```
