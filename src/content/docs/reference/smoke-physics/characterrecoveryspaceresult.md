---
title: "CharacterRecoverySpaceResult"
description: "Result of validating a candidate recovery position against the physics world."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/CharacterRecoverySpace.cs)

Result of validating a candidate recovery position against the physics world.

```csharp
public readonly struct CharacterRecoverySpaceResult : IEquatable<CharacterRecoverySpaceResult>
```

## Constructors

### CharacterRecoverySpaceResult(bool, CharacterRecoverySpaceFailure, Vector3, Vector3, Vector3, float)

```csharp
public CharacterRecoverySpaceResult(bool IsValid, CharacterRecoverySpaceFailure Failure, Vector3 ResolvedFeetPosition, Vector3 GroundPoint, Vector3 GroundNormal, float GroundDistance)
```

Result of validating a candidate recovery position against the physics world.

## Properties

```csharp
public bool IsValid { get; init; }
public CharacterRecoverySpaceFailure Failure { get; init; }
public Vector3 ResolvedFeetPosition { get; init; }
public Vector3 GroundPoint { get; init; }
public Vector3 GroundNormal { get; init; }
public float GroundDistance { get; init; }
```

## Operators

```csharp
public static bool operator !=(CharacterRecoverySpaceResult left, CharacterRecoverySpaceResult right)
public static bool operator ==(CharacterRecoverySpaceResult left, CharacterRecoverySpaceResult right)
```

## Related types

[`CharacterRecoverySpaceFailure`](/reference/smoke-physics/characterrecoveryspacefailure/)
