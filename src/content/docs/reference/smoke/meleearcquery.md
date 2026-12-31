---
title: "MeleeArcQuery"
description: "A frontal melee reach: a horizontal radius, an arc around the attack direction in XZ and a vertical tolerance, so a strike reaches targets on the same layer but not those on a bridge above or a trench below."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke`](/reference/smoke/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/MeleeArcQuery.cs)

A frontal melee reach: a horizontal radius, an arc around the attack direction in XZ and a vertical tolerance, so a strike reaches targets on the same layer but not those on a bridge above or a trench below. The caller tests occlusion.

```csharp
public readonly struct MeleeArcQuery
```

## Constructors

### MeleeArcQuery(float, float, Vector3, float)

```csharp
public MeleeArcQuery(float radius, float halfArcCosine, Vector3 attackDirection, float verticalTolerance)
```

- `radius`: Maximum horizontal distance in the caller's world units.
- `halfArcCosine`: Cosine of the angle from the attack direction to the edge of the arc.
- `attackDirection`: The attack direction; only its horizontal XZ part is used and it must not be vertical.
- `verticalTolerance`: Largest absolute height difference between attacker and target.

## Properties

### Direction

```csharp
public Vector2 Direction { get; }
```

The unit attack direction in XZ, with Z in the Y component.

## Methods

### Contains(Vector3)

```csharp
public bool Contains(Vector3 offset)
```

Tests an offset from the attacker's feet to a target's feet.

### DistanceSquared(Vector3)

```csharp
public static float DistanceSquared(Vector3 offset)
```

The squared horizontal distance for choosing the nearest of several reachable targets.
