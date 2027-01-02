---
title: "NetworkEntityId"
description: "Names a replicated entity on the server and its clients."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Networking`](/reference/smoke-networking/), assembly `Smoke.Networking`, [source](/source/src/Smoke.Networking/ReplicationTypes.cs)

Names a replicated entity on the server and its clients. The identifier of a despawned entity is not given to the next entity that takes its place. The default value names no entity.

```csharp
public readonly struct NetworkEntityId : IEquatable<NetworkEntityId>
```

## Constructors

### NetworkEntityId(uint)

```csharp
public NetworkEntityId(uint Value)
```

Names a replicated entity on the server and its clients. The identifier of a despawned entity is not given to the next entity that takes its place. The default value names no entity.

## Properties

```csharp
public uint Value { get; init; }
```

## Operators

```csharp
public static bool operator !=(NetworkEntityId left, NetworkEntityId right)
public static bool operator ==(NetworkEntityId left, NetworkEntityId right)
```
