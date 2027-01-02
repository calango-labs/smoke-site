---
title: "CourseCarState"
description: "The driven car at the start of a step, with its place on the course (see CourseProgress)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](/source/src/Smoke.Navigation/CourseDriver.cs)

The driven car at the start of a step, with its place on the course (see [`CourseProgress`](/reference/smoke-navigation/courseprogress/)).

```csharp
public readonly struct CourseCarState : IEquatable<CourseCarState>
```

## Constructors

### CourseCarState(Vector3, Quaternion, float, float, float)

```csharp
public CourseCarState(Vector3 Position, Quaternion Orientation, float ForwardSpeed, float Distance, float LateralOffset)
```

The driven car at the start of a step, with its place on the course (see [`CourseProgress`](/reference/smoke-navigation/courseprogress/)).

- `Position`: World position.
- `Orientation`: World orientation; -Z is forward and +Y up.
- `ForwardSpeed`: Speed along the car's forward axis in m/s.
- `Distance`: Distance along the course.
- `LateralOffset`: Offset from the centreline; positive is right.

## Properties

### Position

```csharp
public Vector3 Position { get; init; }
```

World position.

### Orientation

```csharp
public Quaternion Orientation { get; init; }
```

World orientation; -Z is forward and +Y up.

### ForwardSpeed

```csharp
public float ForwardSpeed { get; init; }
```

Speed along the car's forward axis in m/s.

### Distance

```csharp
public float Distance { get; init; }
```

Distance along the course.

### LateralOffset

```csharp
public float LateralOffset { get; init; }
```

Offset from the centreline; positive is right.

## Operators

```csharp
public static bool operator !=(CourseCarState left, CourseCarState right)
public static bool operator ==(CourseCarState left, CourseCarState right)
```
