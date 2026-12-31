---
title: "HeightmapChunkMeshBuilder"
description: "Deterministically builds 3D visual terrain chunk meshes matching WorldHeightmapDescriptor and PhysicsWorld.AddStaticHeightmapChunk with seamless inter-chunk normals, UVs, and configurable vertex colors or splat control UVs."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/HeightmapChunkMeshBuilder.cs)

Deterministically builds 3D visual terrain chunk meshes matching [`WorldHeightmapDescriptor`](/reference/smoke-physics/worldheightmapdescriptor/) and [`PhysicsWorld.AddStaticHeightmapChunk`](/reference/smoke-physics/physicsworld/) with seamless inter-chunk normals, UVs, and configurable vertex colors or splat control UVs.

```csharp
public static class HeightmapChunkMeshBuilder
```

## Methods

### BuildSplatChunkMesh(in WorldHeightmapDescriptor, int, int, ReadOnlySpan&lt;ushort>, SplatControlRect, Vector4, Vector4, int, float, float)

```csharp
public static MeshData BuildSplatChunkMesh(in WorldHeightmapDescriptor descriptor, int chunkX, int chunkZ, ReadOnlySpan<ushort> heightSamples, SplatControlRect controlRect, Vector4 layerMetersA, Vector4 layerMetersB, int sampleStep = 1, float skirtDepth = 1.5, float bareGround = 0)
```

Builds a splat-textured chunk ([`MeshMaterial.TerrainSplat`](/reference/smoke-graphics-abstractions/meshmaterial/)): UVs in world metres, the layers weighted by the control map over `controlRect` (images 0 and 1 are the albedo and normal arrays, image 2 the control map), each layer tiled at its size in `layerMetersA`/`layerMetersB`, and a skirt hanging `skirtDepth` metres below the chunk edges to hide cracks against neighbours of another resolution or source. `bareGround` is [`MeshMaterial.SplatBareGround`](/reference/smoke-graphics-abstractions/meshmaterial/).

Signatures without a description:

```csharp
public static MeshData BuildChunkMesh(in WorldHeightmapDescriptor descriptor, int chunkX, int chunkZ, ReadOnlySpan<ushort> heightSamples, int sampleStep = 1, Func<float, float, float>? dirtRoadMask = null, bool textured = false, TerrainColorPalette? palette = null)
```

## Related types

[`MeshData`](/reference/smoke-graphics-abstractions/meshdata/), [`SplatControlRect`](/reference/smoke-graphics-abstractions/splatcontrolrect/), [`WorldHeightmapDescriptor`](/reference/smoke-physics/worldheightmapdescriptor/), [`TerrainColorPalette`](/reference/smoke-world/terraincolorpalette/)
