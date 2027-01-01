---
title: "CourseProjection"
description: "The nearest centreline point to a world position, expressed in the course frame there."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](/source/src/Smoke.Navigation/CourseProjection.cs)

The nearest centreline point to a world position, expressed in the course frame there.

```csharp
public readonly struct CourseProjection : IEquatable<CourseProjection>
```

## Constructors

### CourseProjection(float, float, float, bool, bool)

```csharp
public CourseProjection(float Distance, float LateralOffset, float Height, bool IsInsideWidth, bool AtWindowEdge)
```

The nearest centreline point to a world position, expressed in the course frame there.

- `Distance`: Distance along the course in meters.
- `LateralOffset`: Offset in meters along the surface; positive is to the right.
- `Height`: Offset in meters along the surface normal; positive is above.
- `IsInsideWidth`: Whether `LateralOffset` is between the edges. Height and overshoot past the ends of an open path are not considered.
- `AtWindowEdge`: A local query stopped at the limit of its search window, so the true nearest point is probably outside it.

## Properties

### Distance

```csharp
public float Distance { get; init; }
```

Distance along the course in meters.

### LateralOffset

```csharp
public float LateralOffset { get; init; }
```

Offset in meters along the surface; positive is to the right.

### Height

```csharp
public float Height { get; init; }
```

Offset in meters along the surface normal; positive is above.

### IsInsideWidth

```csharp
public bool IsInsideWidth { get; init; }
```

Whether `LateralOffset` is between the edges. Height and overshoot past the ends of an open path are not considered.

### AtWindowEdge

```csharp
public bool AtWindowEdge { get; init; }
```

A local query stopped at the limit of its search window, so the true nearest point is probably outside it.

## Operators

```csharp
public static bool operator !=(CourseProjection left, CourseProjection right)
public static bool operator ==(CourseProjection left, CourseProjection right)
```
