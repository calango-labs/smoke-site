---
title: "LocalizedProjectileImpact"
description: "Impact summary produced by ProjectileFlight.StepLocalized."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/ProjectileFlight.cs)

Impact summary produced by [`ProjectileFlight.StepLocalized`](/reference/smoke-combat/projectileflight/).

```csharp
public readonly struct LocalizedProjectileImpact : IEquatable<LocalizedProjectileImpact>
```

## Constructors

### LocalizedProjectileImpact(Vector3, Vector3, LocalizedHitKind, PhysicsRayHit, SkeletalHitResult)

```csharp
public LocalizedProjectileImpact(Vector3 Position, Vector3 Normal, LocalizedHitKind Kind, PhysicsRayHit PhysicsContact, SkeletalHitResult SkeletalHit)
```

Impact summary produced by [`ProjectileFlight.StepLocalized`](/reference/smoke-combat/projectileflight/).

## Properties

```csharp
public Vector3 Position { get; init; }
public Vector3 Normal { get; init; }
public LocalizedHitKind Kind { get; init; }
public PhysicsRayHit PhysicsContact { get; init; }
public SkeletalHitResult SkeletalHit { get; init; }
```

## Operators

```csharp
public static bool operator !=(LocalizedProjectileImpact left, LocalizedProjectileImpact right)
public static bool operator ==(LocalizedProjectileImpact left, LocalizedProjectileImpact right)
```

## Related types

[`LocalizedHitKind`](/reference/smoke-combat/localizedhitkind/), [`SkeletalHitResult`](/reference/smoke-combat/skeletalhitresult/), [`PhysicsRayHit`](/reference/smoke-physics/physicsrayhit/)
