---
title: "CoursePoint"
description: "A control point of a CoursePath."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](/source/src/Smoke.Navigation/CoursePoint.cs)

A control point of a [`CoursePath`](/reference/smoke-navigation/coursepath/).

```csharp
public readonly struct CoursePoint : IEquatable<CoursePoint>
```

## Constructors

### CoursePoint(Vector3, float, float, float)

```csharp
public CoursePoint(Vector3 Position, float LeftHalfWidth, float RightHalfWidth, float Bank = 0)
```

A control point of a [`CoursePath`](/reference/smoke-navigation/coursepath/).

- `Position`: A point on the centreline; the path passes through it.
- `LeftHalfWidth`: Positive width in meters from the centreline to the left edge.
- `RightHalfWidth`: Positive width in meters from the centreline to the right edge.
- `Bank`: Roll in radians about the travel direction, relative to the path's reference frame; positive lowers the right edge. It is interpolated linearly in distance and never wrapped, so values beyond ±π roll the surface over.

## Properties

### Position

```csharp
public Vector3 Position { get; init; }
```

A point on the centreline; the path passes through it.

### LeftHalfWidth

```csharp
public float LeftHalfWidth { get; init; }
```

Positive width in meters from the centreline to the left edge.

### RightHalfWidth

```csharp
public float RightHalfWidth { get; init; }
```

Positive width in meters from the centreline to the right edge.

### Bank

```csharp
public float Bank { get; init; }
```

Roll in radians about the travel direction, relative to the path's reference frame; positive lowers the right edge. It is interpolated linearly in distance and never wrapped, so values beyond ±π roll the surface over.

## Operators

```csharp
public static bool operator !=(CoursePoint left, CoursePoint right)
public static bool operator ==(CoursePoint left, CoursePoint right)
```
