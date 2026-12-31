---
title: "TerrainColorPalette"
description: "Vertex tint palette used by HeightmapChunkMeshBuilder.BuildChunkMesh."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/HeightmapChunkMeshBuilder.cs)

Vertex tint palette used by [`HeightmapChunkMeshBuilder.BuildChunkMesh`](/reference/smoke-world/heightmapchunkmeshbuilder/).

```csharp
public readonly struct TerrainColorPalette : IEquatable<TerrainColorPalette>
```

## Constructors

### TerrainColorPalette(Vector3, Vector3, Vector3, Vector3)

```csharp
public TerrainColorPalette(Vector3 LowGroundColor, Vector3 MidGroundColor, Vector3 RockColor, Vector3 RoadColor)
```

Vertex tint palette used by [`HeightmapChunkMeshBuilder.BuildChunkMesh`](/reference/smoke-world/heightmapchunkmeshbuilder/).

## Properties

```csharp
public Vector3 LowGroundColor { get; init; }
public Vector3 MidGroundColor { get; init; }
public Vector3 RockColor { get; init; }
public Vector3 RoadColor { get; init; }
public static TerrainColorPalette Default { get; }
```

## Operators

```csharp
public static bool operator !=(TerrainColorPalette left, TerrainColorPalette right)
public static bool operator ==(TerrainColorPalette left, TerrainColorPalette right)
```
