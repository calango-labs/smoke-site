---
title: "CourseSample"
description: "The course at one distance."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](/source/src/Smoke.Navigation/CourseSample.cs)

The course at one distance. [`CourseSample.Forward`](/reference/smoke-navigation/coursesample/), [`CourseSample.Up`](/reference/smoke-navigation/coursesample/) and [`CourseSample.Right`](/reference/smoke-navigation/coursesample/) are orthonormal.

```csharp
public readonly struct CourseSample : IEquatable<CourseSample>
```

## Constructors

### CourseSample(float, Vector3, Vector3, Vector3, Vector3, float, float, float, float)

```csharp
public CourseSample(float Distance, Vector3 Position, Vector3 Forward, Vector3 Up, Vector3 Right, float LeftHalfWidth, float RightHalfWidth, float Curvature, float VerticalCurvature)
```

The course at one distance. [`CourseSample.Forward`](/reference/smoke-navigation/coursesample/), [`CourseSample.Up`](/reference/smoke-navigation/coursesample/) and [`CourseSample.Right`](/reference/smoke-navigation/coursesample/) are orthonormal.

- `Distance`: The wrapped (closed) or clamped (open) distance in meters.
- `Position`: The centreline point.
- `Forward`: The travel direction.
- `Up`: The surface normal, including bank. It points down at the top of a loop.
- `Right`: The cross product of `Forward` and `Up`.
- `LeftHalfWidth`: Width in meters to the left edge.
- `RightHalfWidth`: Width in meters to the right edge.
- `Curvature`: Signed turn rate in 1/m within the surface plane; positive turns right.
- `VerticalCurvature`: Signed turn rate in 1/m toward `Up`; positive is a dip or the inside of a loop, negative a crest.

## Properties

### Distance

```csharp
public float Distance { get; init; }
```

The wrapped (closed) or clamped (open) distance in meters.

### Position

```csharp
public Vector3 Position { get; init; }
```

The centreline point.

### Forward

```csharp
public Vector3 Forward { get; init; }
```

The travel direction.

### Up

```csharp
public Vector3 Up { get; init; }
```

The surface normal, including bank. It points down at the top of a loop.

### Right

```csharp
public Vector3 Right { get; init; }
```

The cross product of `Forward` and `Up`.

### LeftHalfWidth

```csharp
public float LeftHalfWidth { get; init; }
```

Width in meters to the left edge.

### RightHalfWidth

```csharp
public float RightHalfWidth { get; init; }
```

Width in meters to the right edge.

### Curvature

```csharp
public float Curvature { get; init; }
```

Signed turn rate in 1/m within the surface plane; positive turns right.

### VerticalCurvature

```csharp
public float VerticalCurvature { get; init; }
```

Signed turn rate in 1/m toward `Up`; positive is a dip or the inside of a loop, negative a crest.

### Orientation

```csharp
public Quaternion Orientation { get; }
```

The rotation taking -Z to [`CourseSample.Forward`](/reference/smoke-navigation/coursesample/) and +Y to [`CourseSample.Up`](/reference/smoke-navigation/coursesample/), for example to respawn a vehicle at `Position + Up * clearance`.

## Operators

```csharp
public static bool operator !=(CourseSample left, CourseSample right)
public static bool operator ==(CourseSample left, CourseSample right)
```
