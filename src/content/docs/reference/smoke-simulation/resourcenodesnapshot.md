---
title: "ResourceNodeSnapshot"
description: "Serializable snapshot of a single node in a ResourceTransferNetwork."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Simulation`](/reference/smoke-simulation/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Simulation/ResourceTransferNetwork.cs)

Serializable snapshot of a single node in a [`ResourceTransferNetwork`](/reference/smoke-simulation/resourcetransfernetwork/).

```csharp
public readonly struct ResourceNodeSnapshot : IEquatable<ResourceNodeSnapshot>
```

## Constructors

### ResourceNodeSnapshot(int, long, long, long, long)

```csharp
public ResourceNodeSnapshot(int NodeId, long Stock, long Capacity, long MaxInputPerStep, long MaxOutputPerStep)
```

Serializable snapshot of a single node in a [`ResourceTransferNetwork`](/reference/smoke-simulation/resourcetransfernetwork/).

## Properties

```csharp
public int NodeId { get; init; }
public long Stock { get; init; }
public long Capacity { get; init; }
public long MaxInputPerStep { get; init; }
public long MaxOutputPerStep { get; init; }
```

## Operators

```csharp
public static bool operator !=(ResourceNodeSnapshot left, ResourceNodeSnapshot right)
public static bool operator ==(ResourceNodeSnapshot left, ResourceNodeSnapshot right)
```
