---
title: "ProjectileFlight"
description: "A swept parabolic flight."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/ProjectileFlight.cs)

A swept parabolic flight. Advance on the simulation clock or use a copy to predict the impact.

```csharp
public struct ProjectileFlight
```

## Constructors

### ProjectileFlight(Vector3, Vector3, float, float, float, float)

```csharp
public ProjectileFlight(Vector3 origin, Vector3 velocity, float gravity, float duration, float groundY, float elapsed = 0)
```

A swept parabolic flight. Advance on the simulation clock or use a copy to predict the impact.

## Fields

```csharp
public const float PredictionStepSeconds = 0.016666668
public readonly Vector3 Origin
public readonly Vector3 InitialVelocity
public readonly float Gravity
public readonly float Duration
public readonly float GroundY
```

## Properties

```csharp
public readonly float Elapsed { get; }
public readonly Vector3 Position { get; }
public readonly bool IsInFlight { get; }
```

## Methods

### Step(float, IRaycastSource?, CharacterController?, CollisionLayer, out Vector3)

```csharp
public bool Step(float seconds, IRaycastSource? world, CharacterController? thrower, CollisionLayer mask, out Vector3 impact)
```

Returns true once, on the step that contacts a collider or reaches the flight limit.

### StepLocalized(float, IRaycastSource?, CharacterController?, CollisionLayer, ReadOnlySpan&lt;SkeletalHitboxSet>, out LocalizedProjectileImpact, long, float, uint)

```csharp
public bool StepLocalized(float seconds, IRaycastSource? world, CharacterController? thrower, CollisionLayer worldOccluderMask, ReadOnlySpan<SkeletalHitboxSet> targets, out LocalizedProjectileImpact impact, long excludedTargetId = 0, float sweepRadius = 0, uint hitboxLayerMask = 4294967295)
```

Advances the projectile along its step segment with continuous detection against world occluders and skeletal hit volumes so fast projectiles do not tunnel through targets.

Signatures without a description:

```csharp
public readonly Vector3 Sample(float seconds)
public readonly Vector3 PredictImpact(IRaycastSource? world, CharacterController? thrower, CollisionLayer mask)
```

## Related types

[`LocalizedProjectileImpact`](/reference/smoke-combat/localizedprojectileimpact/), [`SkeletalHitboxSet`](/reference/smoke-combat/skeletalhitboxset/), [`CharacterController`](/reference/smoke-physics/charactercontroller/), [`CollisionLayer`](/reference/smoke-physics/collisionlayer/), [`IRaycastSource`](/reference/smoke-physics/iraycastsource/)
