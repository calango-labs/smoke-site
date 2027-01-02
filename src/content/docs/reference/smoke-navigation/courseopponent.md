---
title: "CourseOpponent"
description: "Another car near the driven one, in course coordinates."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](/source/src/Smoke.Navigation/CourseDriver.cs)

Another car near the driven one, in course coordinates.

```csharp
public readonly struct CourseOpponent : IEquatable<CourseOpponent>
```

A still hazard such as debris or an oil patch is an opponent with zero speed.

## Constructors

### CourseOpponent(float, float, float, float, float)

```csharp
public CourseOpponent(float Distance, float LateralOffset, float Speed, float HalfWidth, float LateralSpeed = 0)
```

Another car near the driven one, in course coordinates.

- `Distance`: Distance along the course; wrapping on closed paths is handled by the driver.
- `LateralOffset`: Offset from the centreline; positive is right.
- `Speed`: Speed along the course in m/s.
- `HalfWidth`: Half its width in meters.
- `LateralSpeed`: How fast it moves sideways in m/s; positive is to the right.

A still hazard such as debris or an oil patch is an opponent with zero speed.

## Properties

### Distance

```csharp
public float Distance { get; init; }
```

Distance along the course; wrapping on closed paths is handled by the driver.

### LateralOffset

```csharp
public float LateralOffset { get; init; }
```

Offset from the centreline; positive is right.

### Speed

```csharp
public float Speed { get; init; }
```

Speed along the course in m/s.

### HalfWidth

```csharp
public float HalfWidth { get; init; }
```

Half its width in meters.

### LateralSpeed

```csharp
public float LateralSpeed { get; init; }
```

How fast it moves sideways in m/s; positive is to the right.

## Operators

```csharp
public static bool operator !=(CourseOpponent left, CourseOpponent right)
public static bool operator ==(CourseOpponent left, CourseOpponent right)
```
