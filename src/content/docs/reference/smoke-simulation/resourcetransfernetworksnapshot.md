---
title: "ResourceTransferNetworkSnapshot"
description: "Serializable snapshot of a ResourceTransferNetwork."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Simulation`](/reference/smoke-simulation/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Simulation/ResourceTransferNetwork.cs)

Serializable snapshot of a [`ResourceTransferNetwork`](/reference/smoke-simulation/resourcetransfernetwork/).

```csharp
public sealed record ResourceTransferNetworkSnapshot : IEquatable<ResourceTransferNetworkSnapshot>
```

## Constructors

### ResourceTransferNetworkSnapshot(ResourceNodeSnapshot\[\], ResourceConnectionSnapshot\[\])

```csharp
public ResourceTransferNetworkSnapshot(ResourceNodeSnapshot[] Nodes, ResourceConnectionSnapshot[] Connections)
```

Serializable snapshot of a [`ResourceTransferNetwork`](/reference/smoke-simulation/resourcetransfernetwork/).

## Properties

```csharp
public ResourceNodeSnapshot[] Nodes { get; init; }
public ResourceConnectionSnapshot[] Connections { get; init; }
```

## Operators

```csharp
public static bool operator !=(ResourceTransferNetworkSnapshot? left, ResourceTransferNetworkSnapshot? right)
public static bool operator ==(ResourceTransferNetworkSnapshot? left, ResourceTransferNetworkSnapshot? right)
```

## Related types

[`ResourceConnectionSnapshot`](/reference/smoke-simulation/resourceconnectionsnapshot/), [`ResourceNodeSnapshot`](/reference/smoke-simulation/resourcenodesnapshot/)
