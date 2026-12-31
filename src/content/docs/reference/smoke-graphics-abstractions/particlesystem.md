---
title: "ParticleSystem"
description: "Fixed-capacity, deterministic, zero-allocation particle simulator that outputs ViewportMeshInstance poses ready for GPU-instanced rendering with MaterialAlphaMode.Blend."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ParticleSystem.cs)

Fixed-capacity, deterministic, zero-allocation particle simulator that outputs [`ViewportMeshInstance`](/reference/smoke-graphics-abstractions/viewportmeshinstance/) poses ready for GPU-instanced rendering with [`MaterialAlphaMode.Blend`](/reference/smoke-graphics-abstractions/materialalphamode/).

```csharp
public sealed class ParticleSystem
```

## Constructors

```csharp
public ParticleSystem(int capacity = 256, uint seed = 1592642302)
```

## Properties

```csharp
public int Capacity { get; }
public int ActiveCount { get; }
```

## Methods

### Emit(Vector3, in ParticleEmitterConfig)

```csharp
public bool Emit(Vector3 origin, in ParticleEmitterConfig config)
```

Emits a single particle at `origin` without allocating.

### EmitBurst(Vector3, in ParticleEmitterConfig, int)

```csharp
public int EmitBurst(Vector3 origin, in ParticleEmitterConfig config, int count)
```

Emits up to `count` particles in one burst without allocating.

### Update(float)

```csharp
public void Update(float deltaSeconds)
```

Advances all active particles by `deltaSeconds` and compacts expired entries in place.

### BuildInstances(Vector3, Span&lt;ViewportMeshInstance>)

```csharp
public int BuildInstances(Vector3 cameraPosition, Span<ViewportMeshInstance> output)
```

Writes GPU instances for all active particles into `output` and marks remaining slots invisible. Returns the number of visible particle instances written.

### CreateBillboardQuadMesh(string, bool)

```csharp
public static MeshData CreateBillboardQuadMesh(string name = "VfxBillboardQuad", bool emissive = false)
```

Creates a unit alpha-blended billboard quad mesh in the XY plane facing +Z.

### CreateSoftBillboardQuadMesh(string, bool, int)

```csharp
public static (MeshData Mesh, RgbaTextureImage[] Images, MeshTexture[] Textures) CreateSoftBillboardQuadMesh(string name = "VfxSoftBillboardQuad", bool emissive = false, int size = 64)
```

Creates a multi-lobe organic billowy alpha-blended billboard quad mesh with an embedded RGBA cloud-puff texture.

Signatures without a description:

```csharp
public void Clear()
public static MeshData CreateBillboardQuadMesh(float softParticleDistance, string name = "VfxBillboardQuad", bool emissive = false)
public static (MeshData Mesh, RgbaTextureImage[] Images, MeshTexture[] Textures) CreateSoftBillboardQuadMesh(float softParticleDistance, string name = "VfxSoftBillboardQuad", bool emissive = false, int size = 64)
```

## Related types

[`MeshData`](/reference/smoke-graphics-abstractions/meshdata/), [`MeshTexture`](/reference/smoke-graphics-abstractions/meshtexture/), [`ParticleEmitterConfig`](/reference/smoke-graphics-abstractions/particleemitterconfig/), [`RgbaTextureImage`](/reference/smoke-graphics-abstractions/rgbatextureimage/), [`ViewportMeshInstance`](/reference/smoke-graphics-abstractions/viewportmeshinstance/)
