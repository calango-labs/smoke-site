---
title: "NavMeshBuildSettings"
description: "Configuration parameters controlling 3D NavMesh voxelization, polygonization, and agent clearance."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/NavMeshBuildSettings.cs)

Configuration parameters controlling 3D NavMesh voxelization, polygonization, and agent clearance.

```csharp
public readonly struct NavMeshBuildSettings : IEquatable<NavMeshBuildSettings>
```

## Constructors

```csharp
public NavMeshBuildSettings()
```

## Properties

### CellSize

```csharp
public float CellSize { get; init; }
```

Horizontal voxel resolution in meters (smaller captures tighter doorways at higher bake cost).

### CellHeight

```csharp
public float CellHeight { get; init; }
```

Vertical voxel resolution in meters.

### AgentHeight

```csharp
public float AgentHeight { get; init; }
```

Minimum ceiling clearance required for an agent to stand/walk, in meters.

### AgentRadius

```csharp
public float AgentRadius { get; init; }
```

Capsule radius eroded from walls and obstacle edges, in meters.

### AgentMaxClimb

```csharp
public float AgentMaxClimb { get; init; }
```

Maximum vertical step/stair riser height an agent can climb, in meters.

### AgentMaxSlopeDegrees

```csharp
public float AgentMaxSlopeDegrees { get; init; }
```

Maximum walkable slope angle in degrees.

### RegionMinSize

```csharp
public int RegionMinSize { get; init; }
```

Minimum linear region span size (squared inside Recast) below which isolated islands are culled.

### RegionMergeSize

```csharp
public int RegionMergeSize { get; init; }
```

Minimum linear region span size below which regions are merged with neighbors.

### EdgeMaxLen

```csharp
public float EdgeMaxLen { get; init; }
```

Maximum contour edge length in meters before subdivision.

### EdgeMaxError

```csharp
public float EdgeMaxError { get; init; }
```

Maximum contour deviation error from raw voxels, in voxels/meters per Recast config.

### VertsPerPoly

```csharp
public int VertsPerPoly { get; init; }
```

Maximum vertices per convex NavMesh polygon (3..6).

### DetailSampleDist

```csharp
public float DetailSampleDist { get; init; }
```

Sampling distance for detail mesh height approximation, in meters.

### DetailSampleMaxError

```csharp
public float DetailSampleMaxError { get; init; }
```

Maximum vertical error permitted for the detail height mesh, in meters.

### TileSize

```csharp
public int TileSize { get; init; }
```

Tile dimension in voxels along X and Z when building a tiled/dynamic NavMesh.

### HumanoidDefault

```csharp
public static NavMeshBuildSettings HumanoidDefault { get; }
```

Default navigation settings tuned for grounded humanoids.

## Operators

```csharp
public static bool operator !=(NavMeshBuildSettings left, NavMeshBuildSettings right)
public static bool operator ==(NavMeshBuildSettings left, NavMeshBuildSettings right)
```
