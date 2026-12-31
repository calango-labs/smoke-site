---
title: "DecalPool"
description: "Fixed-capacity, zero-allocation ring buffer of surface-aligned world decals rendered via GPU instancing with MaterialAlphaMode.Blend."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/DecalPool.cs)

Fixed-capacity, zero-allocation ring buffer of surface-aligned world decals rendered via GPU instancing with [`MaterialAlphaMode.Blend`](/reference/smoke-graphics-abstractions/materialalphamode/).

```csharp
public sealed class DecalPool
```

## Constructors

```csharp
public DecalPool(int capacity = 128)
```

## Fields

### DefaultSurfaceOffsetMeters

```csharp
public const float DefaultSurfaceOffsetMeters = 0.012
```

Small displacement along the surface normal to avoid depth fighting against the receiver mesh.

## Properties

```csharp
public int Capacity { get; }
public int ActiveCount { get; }
```

## Methods

### Spawn(in DecalSpawnInfo, float)

```csharp
public void Spawn(in DecalSpawnInfo info, float surfaceOffsetMeters = 0.012)
```

Spawns a decal into the ring buffer without allocating, evicting the oldest slot when at capacity.

### Update(float)

```csharp
public void Update(float deltaSeconds)
```

Advances decal lifetimes and expires finished entries without allocating.

### BuildInstances(Span&lt;ViewportMeshInstance>)

```csharp
public int BuildInstances(Span<ViewportMeshInstance> output)
```

Writes GPU instances for all active decals into `output` without allocating. Returns the number of visible decal instances written.

### CreateDecalQuadMesh(string)

```csharp
public static MeshData CreateDecalQuadMesh(string name = "WorldDecalQuad")
```

Creates a unit alpha-blended decal quad mesh in the XY plane facing +Z.

Signatures without a description:

```csharp
public void Clear()
```

## Related types

[`DecalSpawnInfo`](/reference/smoke-graphics-abstractions/decalspawninfo/), [`MeshData`](/reference/smoke-graphics-abstractions/meshdata/), [`ViewportMeshInstance`](/reference/smoke-graphics-abstractions/viewportmeshinstance/)
