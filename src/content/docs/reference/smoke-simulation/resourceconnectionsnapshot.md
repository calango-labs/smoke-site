---
title: "ResourceConnectionSnapshot"
description: "Serializable snapshot of a directed connection in a ResourceTransferNetwork."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Simulation`](/reference/smoke-simulation/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Simulation/ResourceTransferNetwork.cs)

Serializable snapshot of a directed connection in a [`ResourceTransferNetwork`](/reference/smoke-simulation/resourcetransfernetwork/).

```csharp
public readonly struct ResourceConnectionSnapshot : IEquatable<ResourceConnectionSnapshot>
```

## Constructors

### ResourceConnectionSnapshot(int, int, int, long)

```csharp
public ResourceConnectionSnapshot(int ConnectionId, int FromNodeId, int ToNodeId, long CapacityPerStep)
```

Serializable snapshot of a directed connection in a [`ResourceTransferNetwork`](/reference/smoke-simulation/resourcetransfernetwork/).

## Properties

```csharp
public int ConnectionId { get; init; }
public int FromNodeId { get; init; }
public int ToNodeId { get; init; }
public long CapacityPerStep { get; init; }
```

## Operators

```csharp
public static bool operator !=(ResourceConnectionSnapshot left, ResourceConnectionSnapshot right)
public static bool operator ==(ResourceConnectionSnapshot left, ResourceConnectionSnapshot right)
```
