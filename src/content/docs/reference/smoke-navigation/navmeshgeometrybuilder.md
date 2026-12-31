---
title: "NavMeshGeometryBuilder"
description: "Collects triangle soup from heightmap patches, oriented boxes, and arbitrary meshes for 3D NavMesh baking."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/NavMeshGeometryBuilder.cs)

Collects triangle soup from heightmap patches, oriented boxes, and arbitrary meshes for 3D NavMesh baking. Expects right-handed counter-clockwise winding where `Cross(p1 - p0, p2 - p0)` points outward.

```csharp
public sealed class NavMeshGeometryBuilder
```

## Constructors

```csharp
public NavMeshGeometryBuilder()
```

## Properties

```csharp
public bool IsEmpty { get; }
public int VertexCount { get; }
public int TriangleCount { get; }
public Vector3 BoundsMin { get; }
public Vector3 BoundsMax { get; }
```

## Methods

### AddBoxes(ReadOnlySpan&lt;(Vector3 Center, Vector3 Size, Quaternion Rotation)>)

```csharp
public void AddBoxes(ReadOnlySpan<(Vector3 Center, Vector3 Size, Quaternion Rotation)> staticBoxes)
```

Adds nondegenerate oriented boxes to build geometry.

### AddBox(Vector3, Vector3, Quaternion)

```csharp
public void AddBox(Vector3 center, Vector3 size, Quaternion rotation)
```

Appends a solid oriented box whose outward normals match Recast's slope/wall classifier.

### AddHeightmapPatch(float, float, float, float, int, int, float, float, ReadOnlySpan&lt;ushort>, float, float, float, float, int)

```csharp
public void AddHeightmapPatch(float originX, float originZ, float widthMeters, float depthMeters, int sampleCountX, int sampleCountZ, float minHeightMeters, float maxHeightMeters, ReadOnlySpan<ushort> samples, float patchMinX, float patchMinZ, float patchMaxX, float patchMaxZ, int stride = 1)
```

Appends triangles covering a world-space rectangular patch of a 16-bit heightmap.

### AddAreaVolume(Vector3, Vector3, float, NavMeshArea)

```csharp
public void AddAreaVolume(Vector3 center, Vector3 size, float yawRadians, NavMeshArea area)
```

Marks every walkable polygon whose surface lies inside the oriented box (yaw in radians) with `area`, so [`NavMeshFilterConfig`](/reference/smoke-navigation/navmeshfilterconfig/) can price it per agent kind.

### AddOffMeshLink(Vector3, Vector3, float, bool)

```csharp
public void AddOffMeshLink(Vector3 start, Vector3 end, float radius, bool bidirectional = true)
```

Adds an off-mesh link (vault, window, drop) between two points. Agents reach `start` within `radius` and cross to `end`; the planner prices it with [`NavMeshFilterConfig.JumpCost`](/reference/smoke-navigation/navmeshfilterconfig/).

### ComputeContentHash(string)

```csharp
public string ComputeContentHash(string salt)
```

Stable hash of everything that shapes the bake (triangles, area volumes, off-mesh links) mixed with `salt` (build settings, region). Equal keys mean a cached tile set is still valid.

Signatures without a description:

```csharp
public void Clear()
public void AddTriangles(ReadOnlySpan<Vector3> vertices, ReadOnlySpan<int> indices)
```

## Related types

[`NavMeshArea`](/reference/smoke-navigation/navmesharea/)
