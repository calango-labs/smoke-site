---
title: "MeshDistanceRange"
description: "Camera distances in world units for a mesh pose."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MeshDistanceRange.cs)

Camera distances in world units for a mesh pose. The lower bound is inclusive and the upper bound is exclusive.

```csharp
public readonly struct MeshDistanceRange : IEquatable<MeshDistanceRange>
```

## Constructors

### MeshDistanceRange(float, float)

```csharp
public MeshDistanceRange(float minimum, float maximum = Infinity)
```

- `minimum`: The nearest distance at which to draw the mesh.
- `maximum`: The distance at which to stop drawing, or positive infinity.

## Methods

### Equals(MeshDistanceRange)

```csharp
public bool Equals(MeshDistanceRange other)
```

Tests whether both ranges have the same distance limits.

### Contains(Vector3, Vector3)

```csharp
public bool Contains(Vector3 eye, Vector3 origin)
```

Tests the camera distance to the instance origin. The default range accepts all distances.

### EvaluateFadeFactor(Vector3, Vector3, float)

```csharp
public float EvaluateFadeFactor(Vector3 eye, Vector3 origin, float fadeBandMeters)
```

Evaluates a smooth \[0, 1\] fade factor across `fadeBandMeters` inside the near/far bounds.
