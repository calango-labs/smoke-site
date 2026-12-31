---
title: "LocalHeightfieldNavigator"
description: "Allocation-free, AOT-safe local heightfield navigator backed by HeightfieldSearch."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.AI`](/reference/smoke-ai/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/AI/LocalHeightfieldNavigator.cs)

Allocation-free, AOT-safe local heightfield navigator backed by [`HeightfieldSearch`](/reference/smoke-navigation/heightfieldsearch/). Supports static box/thin-barrier obstacles and dynamic cell blocking without coupling to any specific biome or layout.

```csharp
public sealed class LocalHeightfieldNavigator
```

## Fields

```csharp
public const float DefaultCellSizeMeters = 5
```

## Properties

```csharp
public float OriginX { get; }
public float OriginZ { get; }
public float CellSizeMeters { get; }
public long Revision { get; }
```

## Methods

### FromHeightmap(in WorldHeightmapDescriptor, ReadOnlySpan&lt;ushort>, Vector2, int, int, int, float)

```csharp
public static LocalHeightfieldNavigator FromHeightmap(in WorldHeightmapDescriptor descriptor, ReadOnlySpan<ushort> heightSamples, Vector2 anchorWorldXZ, int anchorCellX = 8, int anchorCellZ = 8, int maxAgents = 16, float cellSizeMeters = 5)
```

Builds a 16×16 local heightfield navigation grid aligned so `anchorWorldXZ` sits at the center of cell (`anchorCellX`, `anchorCellZ`).

### AddBoxObstacle(Vector2, Vector2, float)

```csharp
public void AddBoxObstacle(Vector2 centerXZ, Vector2 halfExtentsXZ, float inflationMeters = 0)
```

Rasterizes an axis-aligned static obstacle footprint into blocked navigation cells.

### AddThinBarrier(Vector2, Vector2)

```csharp
public void AddThinBarrier(Vector2 centerXZ, Vector2 halfExtentsXZ)
```

Rasterizes a thin barrier aligned along X so cell centers inside the span block passage without bleeding into adjacent doorway or opening cells along X.

### TryComputeSteeringDirection(int, Vector3, Vector3, out Vector2, float)

```csharp
public bool TryComputeSteeringDirection(int agentIndex, Vector3 currentPos, Vector3 targetPos, out Vector2 desiredDirection, float arrivalRadiusMeters = 1.65)
```

Computes an obstacle-aware horizontal steering vector in XZ with zero steady-state allocations. Returns `false` only when both positions are inside the grid and no walkable route exists.

### CopyActivePath(int, Span&lt;NavigationCell>)

```csharp
public int CopyActivePath(int agentIndex, Span<NavigationCell> destination)
```

Copies the cached waypoint sequence for an agent slot (diagnostic/test helper).

Signatures without a description:

```csharp
public bool TryWorldToCell(Vector3 worldPos, out NavigationCell cell)
public bool TryWorldToCell(Vector2 worldXZ, out NavigationCell cell)
public Vector2 CellCenterWorldXZ(int x, int z)
public bool IsCellBlocked(NavigationCell cell)
public void SetCellBlocked(NavigationCell cell, bool blocked)
public bool SetWorldPointBlocked(Vector2 worldXZ, bool blocked)
```

## Related types

[`NavigationCell`](/reference/smoke-navigation/navigationcell/), [`WorldHeightmapDescriptor`](/reference/smoke-physics/worldheightmapdescriptor/)
