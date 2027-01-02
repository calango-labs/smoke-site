---
title: "CourseProgress"
description: "One participant's progress along a CoursePath, accumulated as signed, unwrapped distance."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](/source/src/Smoke.Navigation/CourseProgress.cs)

One participant's progress along a [`CoursePath`](/reference/smoke-navigation/coursepath/), accumulated as signed, unwrapped distance. Keep it in a mutable field or array element and create it with [`CourseProgress.Start`](/reference/smoke-navigation/courseprogress/); the default value is not usable.

```csharp
public struct CourseProgress
```

[`CourseProgress.TotalDistance`](/reference/smoke-navigation/courseprogress/) follows the position, so driving back and forth over the start line cannot accumulate circuits. Larger totals are further along, which orders participants. A negative [`CourseProgress.LastDelta`](/reference/smoke-navigation/courseprogress/), or a growing gap between [`CourseProgress.FurthestDistance`](/reference/smoke-navigation/courseprogress/) and [`CourseProgress.TotalDistance`](/reference/smoke-navigation/courseprogress/), indicates the wrong way.

## Properties

### TotalDistance

```csharp
public readonly double TotalDistance { get; }
```

Unwrapped distance in meters.

### FurthestDistance

```csharp
public readonly double FurthestDistance { get; }
```

The largest [`CourseProgress.TotalDistance`](/reference/smoke-navigation/courseprogress/) since the last start or reset.

### Distance

```csharp
public readonly float Distance { get; }
```

Distance along the path.

### LastDelta

```csharp
public readonly float LastDelta { get; }
```

Signed distance moved by the last [`CourseProgress.Update`](/reference/smoke-navigation/courseprogress/); zero when it detected a jump.

### Projection

```csharp
public readonly CourseProjection Projection { get; }
```

The result of the last query. After a jump, this is the rejected local result while the other members keep the last accepted state.

### CompletedCircuits

```csharp
public readonly int CompletedCircuits { get; }
```

Forward passes over distance zero of a closed path, minus backward passes: the floor of [`CourseProgress.TotalDistance`](/reference/smoke-navigation/courseprogress/) over the length. It is -1 for a participant starting behind the line. Zero on open paths.

## Methods

### Start(CoursePath, Vector3)

```csharp
public static CourseProgress Start(CoursePath path, Vector3 position)
```

Starts tracking at the nearest point of the whole path. On closed paths the total begins within half a length of zero, so a grid behind the start line has a negative total.

### Update(Vector3, float)

```csharp
public bool Update(Vector3 position, float window = 20)
```

Advances to `position`. Returns false, leaving the progress unchanged, when the position moved more than `window` meters since the last accepted one or its nearest point lies outside the window (teleport, shortcut or lost car). The game then decides: keep waiting, or call [`CourseProgress.Reset`](/reference/smoke-navigation/courseprogress/).

- `position`: The participant's world position.
- `window`: Search distance each way in meters. Keep it well above the movement of one update and below the distance along the path between sections that run close together.

### Reset(double)

```csharp
public void Reset(double totalDistance)
```

Re-seats the progress at an unwrapped distance chosen by the game, such as after a respawn. The next [`CourseProgress.Update`](/reference/smoke-navigation/courseprogress/) expects a position near that point of the centreline.

## Related types

[`CoursePath`](/reference/smoke-navigation/coursepath/), [`CourseProjection`](/reference/smoke-navigation/courseprojection/)
