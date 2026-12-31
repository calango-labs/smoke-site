---
title: "RibbonTrailSystem"
description: "Fixed-capacity, zero-allocation ribbon/trail emitter that stores points in a ring buffer, ages and expires points in place, and writes triangle-list strip geometry directly into caller-provided spans."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/RibbonTrailSystem.cs)

Fixed-capacity, zero-allocation ribbon/trail emitter that stores points in a ring buffer, ages and expires points in place, and writes triangle-list strip geometry directly into caller-provided spans.

```csharp
public sealed class RibbonTrailSystem
```

## Constructors

```csharp
public RibbonTrailSystem(in RibbonTrailConfig config, int maxPoints = 64)
```

## Properties

```csharp
public int Capacity { get; }
public int PointCount { get; }
public bool HasGeometry { get; }
public int RequiredVertexCount { get; }
public int RequiredIndexCount { get; }
public RibbonTrailConfig Config { get; set; }
```

## Methods

### AddPoint(Vector3, Vector3?)

```csharp
public bool AddPoint(Vector3 position, Vector3? customAxis = null)
```

Appends a new control point if it is at least [`RibbonTrailConfig.MinPointDistance`](/reference/smoke-graphics-abstractions/ribbontrailconfig/) away from the most recent point. When at capacity, the oldest point is overwritten in place without allocating.

### Update(float)

```csharp
public void Update(float deltaSeconds)
```

Advances all point ages by `deltaSeconds` and drops expired points from the tail.

### EvaluatePoint(int, out Vector3, out float, out Vector3, out float, out float)

```csharp
public void EvaluatePoint(int index, out Vector3 position, out float width, out Vector3 color, out float opacity, out float normalizedAge)
```

Evaluates the interpolated properties of trail point `index` (0 = oldest tail, [`RibbonTrailSystem.PointCount`](/reference/smoke-graphics-abstractions/ribbontrailsystem/) - 1 = newest head).

### BuildGeometry(Vector3, Span&lt;MeshVertex>, Span&lt;uint>, out int, out int)

```csharp
public bool BuildGeometry(Vector3 cameraPosition, Span<MeshVertex> vertices, Span<uint> indices, out int vertexCount, out int indexCount)
```

Generates triangle-list ribbon geometry directly into caller-provided spans with zero allocations. Returns `false` if fewer than two points exist or the destination spans are too small.

### CreateTrailMaterial(string, bool)

```csharp
public MeshMaterial CreateTrailMaterial(string name = "VfxRibbonTrail", bool emissive = true)
```

Creates a double-sided alpha-blended material configured for this ribbon trail.

### CreateSoftRibbonTexture(int, int)

```csharp
public static (RgbaTextureImage Image, MeshTexture Texture) CreateSoftRibbonTexture(int width = 64, int height = 32)
```

Creates a smooth cross-section and tail-fading RGBA texture for ribbon trails.

Signatures without a description:

```csharp
public void Clear()
```

## Related types

[`MeshMaterial`](/reference/smoke-graphics-abstractions/meshmaterial/), [`MeshTexture`](/reference/smoke-graphics-abstractions/meshtexture/), [`MeshVertex`](/reference/smoke-graphics-abstractions/meshvertex/), [`RgbaTextureImage`](/reference/smoke-graphics-abstractions/rgbatextureimage/), [`RibbonTrailConfig`](/reference/smoke-graphics-abstractions/ribbontrailconfig/)
