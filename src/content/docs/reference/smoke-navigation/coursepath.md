---
title: "CoursePath"
description: "An immutable 3D course centreline: a centripetal Catmull-Rom spline through control points, addressed by distance in meters and tabulated at a fixed spacing."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](/source/src/Smoke.Navigation/CoursePath.Projection.cs)

An immutable 3D course centreline: a centripetal Catmull-Rom spline through control points, addressed by distance in meters and tabulated at a fixed spacing. +Y is up, -Z is forward and +X is right.

```csharp
public sealed class CoursePath
```

The reference up is carried along the curve, so it stays continuous through loops and is inverted at their top. While the path is within about 25 degrees of horizontal and the carried frame is upright, it is levelled to world up; the levelling fades out toward 60 degrees of pitch or a sideways roll. Closed paths spread any remaining twist evenly so the frame meets itself at the seam. [`CoursePoint.Bank`](/reference/smoke-navigation/coursepoint/) rolls this reference.

Position and direction are continuous; curvature can step at control points. Queries do not allocate, and the path can be shared between threads.

## Constructors

### CoursePath(ReadOnlySpan&lt;CoursePoint>, bool, float)

```csharp
public CoursePath(ReadOnlySpan<CoursePoint> points, bool closed, float sampleSpacing = 1)
```

Builds a path.

- `points`: At least two control points, or three when closed. Do not repeat the first point to close.
- `closed`: Whether the last point connects back to the first.
- `sampleSpacing`: Largest distance in meters between table samples. Smaller values follow tight features more closely and cost memory and global query time.

## Properties

### Length

```csharp
public float Length { get; }
```

Total length in meters.

### IsClosed

```csharp
public bool IsClosed { get; }
```

Whether distances wrap around.

### SampleSpacing

```csharp
public float SampleSpacing { get; }
```

The distance between table samples, at most the requested spacing.

### PointCount

```csharp
public int PointCount { get; }
```

The number of control points.

## Methods

### GetPointDistance(int)

```csharp
public float GetPointDistance(int index)
```

The distance at which the path passes through control point `index`.

### WrapDistance(float)

```csharp
public float WrapDistance(float distance)
```

Wraps a distance into \[0, [`CoursePath.Length`](/reference/smoke-navigation/coursepath/)) on closed paths and clamps it on open ones.

### Sample(float)

```csharp
public CourseSample Sample(float distance)
```

Samples the course at a distance in constant time.

### Project(Vector3)

```csharp
public CourseProjection Project(Vector3 position)
```

Finds the nearest centreline point anywhere on the path. The cost grows with the path length, and crossings can return either section; use it to place a participant, then query locally.

### Project(Vector3, float, float)

```csharp
public CourseProjection Project(Vector3 position, float nearDistance, float window)
```

Finds the nearest centreline point within `window` meters along the path of `nearDistance`. The cost depends on the window and sample spacing, not the path length.

## Related types

[`CoursePoint`](/reference/smoke-navigation/coursepoint/), [`CourseProjection`](/reference/smoke-navigation/courseprojection/), [`CourseSample`](/reference/smoke-navigation/coursesample/)
