---
title: "LocomotionSettings"
description: "Describes how a looping locomotion clip covers ground and where it can rest."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/LocomotionPlayback.cs)

Describes how a looping locomotion clip covers ground and where it can rest.

```csharp
public readonly struct LocomotionSettings : IEquatable<LocomotionSettings>
```

All rates are per caller-defined step, such as one fixed update or one present, so the result depends only on the sequence of displacements. Lengths use the caller's ground units, scaled with the character.

## Constructors

### LocomotionSettings(float, float, float, float, float, float, float, float)

```csharp
public LocomotionSettings(float ClipDuration, float StrideLength, float NeutralTime, float NeutralInterval, float SpeedSmoothing, float StopSpeed, float SettleStep, float MaxTurn)
```

Describes how a looping locomotion clip covers ground and where it can rest.

- `ClipDuration`: The loop length in clip seconds.
- `StrideLength`: The ground distance covered by one loop of the clip.
- `NeutralTime`: A clip time with a neutral pose, such as the feet passing, in \[0, duration).
- `NeutralInterval`: The clip time between neutral poses. It divides the duration (half of it for two per loop).
- `SpeedSmoothing`: The fraction, in (0, 1\], by which the smoothed speed approaches each step's distance.
- `StopSpeed`: The smoothed distance per step at or below which the clip settles instead of walking.
- `SettleStep`: The most clip time a settling character advances per step toward the next neutral pose.
- `MaxTurn`: The most radians a character turns per step toward its direction of motion.

All rates are per caller-defined step, such as one fixed update or one present, so the result depends only on the sequence of displacements. Lengths use the caller's ground units, scaled with the character.

## Properties

### ClipDuration

```csharp
public float ClipDuration { get; init; }
```

The loop length in clip seconds.

### StrideLength

```csharp
public float StrideLength { get; init; }
```

The ground distance covered by one loop of the clip.

### NeutralTime

```csharp
public float NeutralTime { get; init; }
```

A clip time with a neutral pose, such as the feet passing, in \[0, duration).

### NeutralInterval

```csharp
public float NeutralInterval { get; init; }
```

The clip time between neutral poses. It divides the duration (half of it for two per loop).

### SpeedSmoothing

```csharp
public float SpeedSmoothing { get; init; }
```

The fraction, in (0, 1\], by which the smoothed speed approaches each step's distance.

### StopSpeed

```csharp
public float StopSpeed { get; init; }
```

The smoothed distance per step at or below which the clip settles instead of walking.

### SettleStep

```csharp
public float SettleStep { get; init; }
```

The most clip time a settling character advances per step toward the next neutral pose.

### MaxTurn

```csharp
public float MaxTurn { get; init; }
```

The most radians a character turns per step toward its direction of motion.

## Methods

### Validate()

```csharp
public void Validate()
```

Throws when a setting is outside its documented range.

## Operators

```csharp
public static bool operator !=(LocomotionSettings left, LocomotionSettings right)
public static bool operator ==(LocomotionSettings left, LocomotionSettings right)
```
