---
title: "SightCone"
description: "Range and horizontal field-of-view checks for a sight query."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Perception`](/reference/smoke-perception/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Perception/SightCone.cs)

Range and horizontal field-of-view checks for a sight query. The caller tests occlusion.

```csharp
public readonly struct SightCone
```

## Constructors

### SightCone(float, float)

```csharp
public SightCone(float range, float halfAngleCosine)
```

- `range`: Maximum distance in the caller's world units.
- `halfAngleCosine`: Cosine of the angle from the forward axis to the edge of the field of view.

## Properties

### Range

```csharp
public float Range { get; }
```

Farthest distance seen.

### HalfAngleCosine

```csharp
public float HalfAngleCosine { get; }
```

Cosine of the angle between the facing direction and each side.

## Methods

### WithRangeScale(float)

```csharp
public SightCone WithRangeScale(float multiplier)
```

Returns a cone with the range scaled by a finite, non-negative multiplier and the same field of view.

### Contains(Vector2, Vector2)

```csharp
public bool Contains(Vector2 offset, Vector2 facing)
```

Tests a target offset on a plane. Facing must be a unit direction or zero to see in all directions.

### Contains(Vector3, Vector2)

```csharp
public bool Contains(Vector3 offset, Vector2 facing)
```

Tests full 3D distance and horizontal field of view in a Y-up world.

- `offset`: The offset from the observer to the target.
- `facing`: A horizontal unit direction in XZ, or zero to see in all directions.
