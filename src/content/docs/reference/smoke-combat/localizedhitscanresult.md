---
title: "LocalizedHitscanResult"
description: "Result of a localized hitscan trace resolving world occluders and skeletal hit volumes together."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/Hitscan.cs)

Result of a localized hitscan trace resolving world occluders and skeletal hit volumes together.

```csharp
public readonly struct LocalizedHitscanResult : IEquatable<LocalizedHitscanResult>
```

## Constructors

### LocalizedHitscanResult(Vector3, Vector3, Vector3, float, LocalizedHitKind, PhysicsRayHit, SkeletalHitResult)

```csharp
public LocalizedHitscanResult(Vector3 Direction, Vector3 EndPoint, Vector3 Normal, float Distance, LocalizedHitKind Kind, PhysicsRayHit PhysicsContact, SkeletalHitResult SkeletalHit)
```

Result of a localized hitscan trace resolving world occluders and skeletal hit volumes together.

## Properties

```csharp
public Vector3 Direction { get; init; }
public Vector3 EndPoint { get; init; }
public Vector3 Normal { get; init; }
public float Distance { get; init; }
public LocalizedHitKind Kind { get; init; }
public PhysicsRayHit PhysicsContact { get; init; }
public SkeletalHitResult SkeletalHit { get; init; }
public bool Hit { get; }
```

## Operators

```csharp
public static bool operator !=(LocalizedHitscanResult left, LocalizedHitscanResult right)
public static bool operator ==(LocalizedHitscanResult left, LocalizedHitscanResult right)
```

## Related types

[`LocalizedHitKind`](/reference/smoke-combat/localizedhitkind/), [`SkeletalHitResult`](/reference/smoke-combat/skeletalhitresult/), [`PhysicsRayHit`](/reference/smoke-physics/physicsrayhit/)
