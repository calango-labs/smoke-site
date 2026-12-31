---
title: "Transform3"
description: "A 3D transform with a unit quaternion and an explicit scale."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Mathematics`](/reference/smoke-mathematics/), assembly `Smoke.Mathematics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Mathematics/Transform3.cs)

A 3D transform with a unit quaternion and an explicit scale.

```csharp
public readonly struct Transform3 : IEquatable<Transform3>
```

## Constructors

### Transform3(Vector3, Quaternion, Vector3)

```csharp
public Transform3(Vector3 Position, Quaternion Orientation, Vector3 Scale)
```

A 3D transform with a unit quaternion and an explicit scale.

## Properties

```csharp
public Vector3 Position { get; init; }
public Quaternion Orientation { get; init; }
public Vector3 Scale { get; init; }
public static Transform3 Identity { get; }
public bool IsFinite { get; }
```

## Methods

### ToMatrix()

```csharp
public Matrix4x4 ToMatrix()
```

Builds a System.Numerics row-vector matrix that applies scale, rotation, then translation.

### TransformPoint(Vector3)

```csharp
public Vector3 TransformPoint(Vector3 point)
```

Transforms a point in local space into parent/world space.

### CombineWithParent(in Transform3)

```csharp
public Transform3 CombineWithParent(in Transform3 parent)
```

Composes this local transform with a parent transform (assuming uniform/positive scale). The result equals `ToMatrix() * parent.ToMatrix()`: the local rotation is applied first, then the parent rotation.

### ComposeMatrices(ReadOnlySpan&lt;Transform3>, Span&lt;Matrix4x4>)

```csharp
public static void ComposeMatrices(ReadOnlySpan<Transform3> source, Span<Matrix4x4> destination)
```

Converts a contiguous span of [`Transform3`](/reference/smoke-mathematics/transform3/) values into matrices with zero allocations.

## Operators

```csharp
public static bool operator !=(Transform3 left, Transform3 right)
public static bool operator ==(Transform3 left, Transform3 right)
```
