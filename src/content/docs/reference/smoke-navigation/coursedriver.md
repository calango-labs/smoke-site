---
title: "CourseDriver"
description: "Drives one car along a CourseDriveProfile with pure-pursuit steering and feed-forward speed control, passing or following the opponents it is given."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](/source/src/Smoke.Navigation/CourseDriver.cs)

Drives one car along a [`CourseDriveProfile`](/reference/smoke-navigation/coursedriveprofile/) with pure-pursuit steering and feed-forward speed control, passing or following the opponents it is given. Updates do not allocate.

```csharp
public sealed class CourseDriver
```

Getting unstuck (walls, spins at rest) is left to the game.

## Constructors

### CourseDriver(CourseDriveProfile, in CourseDriverSettings)

```csharp
public CourseDriver(CourseDriveProfile profile, in CourseDriverSettings settings)
```

Creates a driver.

## Methods

### Reset()

```csharp
public void Reset()
```

Forgets the current traffic maneuver, for example after a respawn.

### Update(in CourseCarState, float, ReadOnlySpan&lt;CourseOpponent>)

```csharp
public CourseDriveCommand Update(in CourseCarState car, float deltaSeconds, ReadOnlySpan<CourseOpponent> opponents = default)
```

Computes this step's controls.

- `car`: The driven car.
- `deltaSeconds`: Step length.
- `opponents`: Cars nearby; do not include the driven one.

## Related types

[`CourseCarState`](/reference/smoke-navigation/coursecarstate/), [`CourseDriveCommand`](/reference/smoke-navigation/coursedrivecommand/), [`CourseDriveProfile`](/reference/smoke-navigation/coursedriveprofile/), [`CourseDriverSettings`](/reference/smoke-navigation/coursedriversettings/), [`CourseOpponent`](/reference/smoke-navigation/courseopponent/)
