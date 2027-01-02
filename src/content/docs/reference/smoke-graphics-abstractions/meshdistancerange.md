---
title: "MeshDistanceRange"
description: "Camera distances in world units for a mesh pose."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/MeshDistanceRange.cs)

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

## Fields

### ReferenceFocalLength

```csharp
public const float ReferenceFocalLength = 1.7320508
```

1 / tan(60 degrees / 2). The distances of [`MeshDistanceRange.ForLevel`](/reference/smoke-graphics-abstractions/meshdistancerange/) apply to a camera with this focal length.

## Properties

### Maximum

```csharp
public float Maximum { get; }
```

The distance at which drawing stops for a vertical field of view of 60 degrees, or positive infinity.

### IsLevel

```csharp
public bool IsLevel { get; }
```

Whether [`MeshDistanceRange.ForLevel`](/reference/smoke-graphics-abstractions/meshdistancerange/) created the range.

## Methods

### ForLevel(float, float, float, float)

```csharp
public static MeshDistanceRange ForLevel(float start, float end, float offset = 0, float drawDistance = Infinity)
```

Creates the range of one level of detail. Its limits grow with the focal length of the camera, so a scope brings the detail back.

- `start`: Where the level begins for a vertical field of view of 60 degrees. Zero for the most detailed level.
- `end`: Where the next level begins for the same field of view, or positive infinity.
- `offset`: A distance added to both limits for any field of view, such as the one from the origin to the center of the mesh.
- `drawDistance`: The distance at which every level stops being drawn for any field of view, or positive infinity.

### Equals(MeshDistanceRange)

```csharp
public bool Equals(MeshDistanceRange other)
```

Tests whether both ranges have the same distance limits.

### Contains(Vector3, Vector3, float)

```csharp
public bool Contains(Vector3 eye, Vector3 origin, float zoom = 1)
```

Tests the camera distance to the instance origin. The default range accepts all distances.

- `zoom`: The focal length of the camera divided by [`MeshDistanceRange.ReferenceFocalLength`](/reference/smoke-graphics-abstractions/meshdistancerange/). It affects levels of detail only.

### CastsShadow(Vector3, Vector3, float, float)

```csharp
public bool CastsShadow(Vector3 eye, Vector3 origin, float fadeBandMeters, float zoom = 1)
```

Tests whether the mesh casts the shadow at this distance. Of two levels of detail the next one takes over as soon as it is complete, because it usually lies inside the previous one, whose shadow would darken it through the holes of the dissolve.

- `eye`: The camera position.
- `origin`: The origin of the instance.
- `fadeBandMeters`: The width of the dissolve. Zero switches at once.
- `zoom`: The focal length of the camera divided by [`MeshDistanceRange.ReferenceFocalLength`](/reference/smoke-graphics-abstractions/meshdistancerange/). It affects levels of detail only.

At each limit the band is at most an eighth of the limit distance.

### EvaluateFadeFactor(Vector3, Vector3, float, float)

```csharp
public float EvaluateFadeFactor(Vector3 eye, Vector3 origin, float fadeBandMeters, float zoom = 1)
```

Evaluates a \[0, 1\] fade factor. The mesh fades out over the last `fadeBandMeters` before its maximum. It fades in before its minimum, and is complete one band before it, so two ranges that share a limit never leave a gap between them.

- `eye`: The camera position.
- `origin`: The origin of the instance.
- `fadeBandMeters`: The width of the dissolve. Zero switches at once.
- `zoom`: The focal length of the camera divided by [`MeshDistanceRange.ReferenceFocalLength`](/reference/smoke-graphics-abstractions/meshdistancerange/). It affects levels of detail only.

At each limit the band is at most an eighth of the limit distance.
