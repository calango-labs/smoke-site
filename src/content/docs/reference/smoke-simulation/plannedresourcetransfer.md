---
title: "PlannedResourceTransfer"
description: "Planned single-step transfer along a directed connection in a ResourceTransferNetwork."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Simulation`](/reference/smoke-simulation/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Simulation/ResourceTransferNetwork.cs)

Planned single-step transfer along a directed connection in a [`ResourceTransferNetwork`](/reference/smoke-simulation/resourcetransfernetwork/).

```csharp
public readonly struct PlannedResourceTransfer : IEquatable<PlannedResourceTransfer>
```

## Constructors

### PlannedResourceTransfer(int, int, int, long)

```csharp
public PlannedResourceTransfer(int ConnectionId, int FromNodeId, int ToNodeId, long Amount)
```

Planned single-step transfer along a directed connection in a [`ResourceTransferNetwork`](/reference/smoke-simulation/resourcetransfernetwork/).

## Properties

```csharp
public int ConnectionId { get; init; }
public int FromNodeId { get; init; }
public int ToNodeId { get; init; }
public long Amount { get; init; }
```

## Operators

```csharp
public static bool operator !=(PlannedResourceTransfer left, PlannedResourceTransfer right)
public static bool operator ==(PlannedResourceTransfer left, PlannedResourceTransfer right)
```
