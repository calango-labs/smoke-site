---
title: "ResourceTransferNetworkSnapshot"
description: "Serializable snapshot of a ResourceTransferNetwork."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Simulation`](/reference/smoke-simulation/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Simulation/ResourceTransferNetwork.cs)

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
