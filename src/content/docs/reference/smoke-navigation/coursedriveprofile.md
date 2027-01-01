---
title: "CourseDriveProfile"
description: "A driving line over a CoursePath and the speed to hold along it, computed once for a vehicle capability."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](/source/src/Smoke.Navigation/CourseDriveProfile.cs)

A driving line over a [`CoursePath`](/reference/smoke-navigation/coursepath/) and the speed to hold along it, computed once for a vehicle capability. Immutable, so any number of [`CourseDriver`](/reference/smoke-navigation/coursedriver/) instances can share it.

```csharp
public sealed class CourseDriveProfile
```

Speeds respect cornering grip on the line (including bank, dips and crests), then braking and acceleration, each reduced by the grip already used for cornering and adjusted for slope. Closed paths wrap across the seam.

## Constructors

### CourseDriveProfile(CoursePath, in CourseDriveLimits, ReadOnlySpan&lt;float>)

```csharp
public CourseDriveProfile(CoursePath path, in CourseDriveLimits limits, ReadOnlySpan<float> lateralOffsets = default)
```

Builds a profile.

- `path`: The course.
- `limits`: The vehicle capability.
- `lateralOffsets`: The driving line as offsets (positive right) spaced evenly in distance: from 0 to just before the length on closed paths, both ends included on open ones. One value is a constant offset. Values are clamped to the usable width. When empty, a line that flattens the corners is computed.

## Properties

### Path

```csharp
public CoursePath Path { get; }
```

The course.

### Limits

```csharp
public CourseDriveLimits Limits { get; }
```

The capability the profile was built for.

## Methods

### GetOffset(float)

```csharp
public float GetOffset(float distance)
```

The line's lateral offset at a distance; positive is right of the centreline.

### GetSpeed(float)

```csharp
public float GetSpeed(float distance)
```

The speed in m/s to hold at a distance.

## Related types

[`CourseDriveLimits`](/reference/smoke-navigation/coursedrivelimits/), [`CoursePath`](/reference/smoke-navigation/coursepath/)
