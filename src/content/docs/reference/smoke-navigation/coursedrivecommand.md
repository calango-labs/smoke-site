---
title: "CourseDriveCommand"
description: "Controls for one step, for the game to map onto its vehicle."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](/source/src/Smoke.Navigation/CourseDriver.cs)

Controls for one step, for the game to map onto its vehicle.

```csharp
public readonly struct CourseDriveCommand : IEquatable<CourseDriveCommand>
```

## Constructors

### CourseDriveCommand(float, float, float, float, float)

```csharp
public CourseDriveCommand(float Steer, float Throttle, float Brake, float TargetSpeed, float LateralOffset)
```

Controls for one step, for the game to map onto its vehicle.

- `Steer`: In \[-1, 1\]; positive steers right.
- `Throttle`: In \[0, 1\].
- `Brake`: In \[0, 1\].
- `TargetSpeed`: The speed in m/s the controls aim for.
- `LateralOffset`: The course offset the steering aims for.

## Properties

### Steer

```csharp
public float Steer { get; init; }
```

In \[-1, 1\]; positive steers right.

### Throttle

```csharp
public float Throttle { get; init; }
```

In \[0, 1\].

### Brake

```csharp
public float Brake { get; init; }
```

In \[0, 1\].

### TargetSpeed

```csharp
public float TargetSpeed { get; init; }
```

The speed in m/s the controls aim for.

### LateralOffset

```csharp
public float LateralOffset { get; init; }
```

The course offset the steering aims for.

## Operators

```csharp
public static bool operator !=(CourseDriveCommand left, CourseDriveCommand right)
public static bool operator ==(CourseDriveCommand left, CourseDriveCommand right)
```
