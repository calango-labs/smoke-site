---
title: "ViewportMeshInstance"
description: "A mesh pose with positive scale applied before rotation and translation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ViewportContracts.cs)

A mesh pose with positive scale applied before rotation and translation.

```csharp
public readonly struct ViewportMeshInstance : IEquatable<ViewportMeshInstance>
```

## Constructors

### ViewportMeshInstance(Vector3, Quaternion, Vector3)

```csharp
public ViewportMeshInstance(Vector3 Position, Quaternion Orientation, Vector3 Scale)
```

A mesh pose with positive scale applied before rotation and translation.

## Properties

### DistanceGroup

```csharp
public MeshDistanceSelector? DistanceGroup { get; init; }
```

Optional shared distance test applied before color and shadow submission.

### Tint

```csharp
public Vector3 Tint { get; init; }
```

Linear RGB multiplier for the mesh material, with components from zero to one.

### Dent

```csharp
public MeshDent Dent { get; init; }
```

Optional mesh-local dent evaluated by the instanced renderer.

### DeformationLatticeSlot

```csharp
public byte DeformationLatticeSlot { get; init; }
```

Optional 1-based slot index (1..64) into the GPU 24-node volumetric deformation lattice SSBO.

### SurfaceDust

```csharp
public uint SurfaceDust { get; init; }
```

Six four-bit surface levels. Low to high are front, rear, left, right, top and bottom.

### SurfaceStains

```csharp
public uint SurfaceStains { get; init; }
```

Six four-bit surface levels. Low to high are front, rear, left, right, top and bottom.

### Visible

```csharp
public bool Visible { get; init; }
```

Whether the renderer records draws for this instance.

### DrawDistance

```csharp
public MeshDistanceRange DrawDistance { get; init; }
```

Optional camera distance range for color draws and shadow casters.

### Opacity

```csharp
public float Opacity { get; init; }
```

Instance opacity from zero to one: `1` renders normally, `0` skips the color pass while still casting directional shadows, and values in `(0, 1)` dissolve via screen-door dithering.

### CastsShadow

```csharp
public bool CastsShadow { get; init; }
```

Whether the renderer includes this instance in directional shadow passes. Defaults to `true`.

### FlipbookFrame

```csharp
public uint FlipbookFrame { get; init; }
```

Optional packed flipbook atlas frame state (0 = disabled). Produced by [`ParticleFlipbookConfig.PackFrame`](/reference/smoke-graphics-abstractions/particleflipbookconfig/) and consumed by the instanced viewport shader when no [`ViewportMeshInstance.Dent`](/reference/smoke-graphics-abstractions/viewportmeshinstance/) is active.

Signatures without a description:

```csharp
public Vector3 Position { get; init; }
public Quaternion Orientation { get; init; }
public Vector3 Scale { get; init; }
```

## Operators

```csharp
public static bool operator !=(ViewportMeshInstance left, ViewportMeshInstance right)
public static bool operator ==(ViewportMeshInstance left, ViewportMeshInstance right)
```

## Related types

[`MeshDent`](/reference/smoke-graphics-abstractions/meshdent/), [`MeshDistanceRange`](/reference/smoke-graphics-abstractions/meshdistancerange/), [`MeshDistanceSelector`](/reference/smoke-graphics-abstractions/meshdistanceselector/)
