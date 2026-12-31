---
title: "GridChunkTransition"
description: "Single chunk residency transition emitted by GridChunkResidency.Update."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/GridChunkResidency.cs)

Single chunk residency transition emitted by [`GridChunkResidency.Update`](/reference/smoke-world/gridchunkresidency/).

```csharp
public readonly struct GridChunkTransition : IEquatable<GridChunkTransition>
```

## Constructors

### GridChunkTransition(GridChunkCoord, GridResidencyTier, GridResidencyTier)

```csharp
public GridChunkTransition(GridChunkCoord Coord, GridResidencyTier Previous, GridResidencyTier Current)
```

Single chunk residency transition emitted by [`GridChunkResidency.Update`](/reference/smoke-world/gridchunkresidency/).

## Properties

```csharp
public GridChunkCoord Coord { get; init; }
public GridResidencyTier Previous { get; init; }
public GridResidencyTier Current { get; init; }
```

## Operators

```csharp
public static bool operator !=(GridChunkTransition left, GridChunkTransition right)
public static bool operator ==(GridChunkTransition left, GridChunkTransition right)
```

## Related types

[`GridChunkCoord`](/reference/smoke-world/gridchunkcoord/), [`GridResidencyTier`](/reference/smoke-world/gridresidencytier/)
