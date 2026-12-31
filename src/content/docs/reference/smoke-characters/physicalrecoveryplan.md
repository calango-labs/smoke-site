---
title: "PhysicalRecoveryPlan"
description: "Validated spatial placement and geometric orientation plan for recovering a character from physics to animation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/PhysicalRecoveryCoordinator.cs)

Validated spatial placement and geometric orientation plan for recovering a character from physics to animation.

```csharp
public readonly struct PhysicalRecoveryPlan : IEquatable<PhysicalRecoveryPlan>
```

## Constructors

### PhysicalRecoveryPlan(Vector3, float, RigOrientationResult, CharacterRecoverySpaceResult, int)

```csharp
public PhysicalRecoveryPlan(Vector3 ResolvedFeetPosition, float PlanarYawRadians, RigOrientationResult Orientation, CharacterRecoverySpaceResult SpaceResult, int SelectedCandidateIndex)
```

Validated spatial placement and geometric orientation plan for recovering a character from physics to animation.

## Properties

```csharp
public Vector3 ResolvedFeetPosition { get; init; }
public float PlanarYawRadians { get; init; }
public RigOrientationResult Orientation { get; init; }
public CharacterRecoverySpaceResult SpaceResult { get; init; }
public int SelectedCandidateIndex { get; init; }
```

## Operators

```csharp
public static bool operator !=(PhysicalRecoveryPlan left, PhysicalRecoveryPlan right)
public static bool operator ==(PhysicalRecoveryPlan left, PhysicalRecoveryPlan right)
```

## Related types

[`CharacterRecoverySpaceResult`](/reference/smoke-physics/characterrecoveryspaceresult/), [`RigOrientationResult`](/reference/smoke-physics/rigorientationresult/)
