---
title: "CharacterRecoverySpaceQuery"
description: "Parameters for validating whether an upright character capsule can safely occupy a recovery location."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/CharacterRecoverySpace.cs)

Parameters for validating whether an upright character capsule can safely occupy a recovery location.

```csharp
public readonly struct CharacterRecoverySpaceQuery : IEquatable<CharacterRecoverySpaceQuery>
```

## Constructors

### CharacterRecoverySpaceQuery(float, float, float, float, float, float, CollisionLayer, CollisionLayer, bool, CharacterController?, uint)

```csharp
public CharacterRecoverySpaceQuery(float CapsuleRadius, float CapsuleHeight, float MinGroundNormalY = 0.7, float GroundProbeUpMeters = 0.45, float GroundProbeDownMeters = 1.25, float ContactSkinMeters = 0.01, CollisionLayer GroundLayerMask = CollisionLayer.WorldStatic | CollisionLayer.WorldDynamic, CollisionLayer ObstacleLayerMask = CollisionLayer.WorldStatic | CollisionLayer.WorldDynamic | CollisionLayer.Character | CollisionLayer.Ragdoll, bool IgnoreTriggers = true, CharacterController? IgnoredCharacter = null, uint IgnoredNonCollidingGroup = 0)
```

Parameters for validating whether an upright character capsule can safely occupy a recovery location.

## Properties

```csharp
public float CapsuleRadius { get; init; }
public float CapsuleHeight { get; init; }
public float MinGroundNormalY { get; init; }
public float GroundProbeUpMeters { get; init; }
public float GroundProbeDownMeters { get; init; }
public float ContactSkinMeters { get; init; }
public CollisionLayer GroundLayerMask { get; init; }
public CollisionLayer ObstacleLayerMask { get; init; }
public bool IgnoreTriggers { get; init; }
public CharacterController? IgnoredCharacter { get; init; }
public uint IgnoredNonCollidingGroup { get; init; }
```

## Methods

### FromControllerSettings(CharacterControllerSettings, CharacterController?, uint, float, float)

```csharp
public static CharacterRecoverySpaceQuery FromControllerSettings(CharacterControllerSettings settings, CharacterController? ignoredCharacter = null, uint ignoredNonCollidingGroup = 0, float groundProbeUpMeters = 0.45, float groundProbeDownMeters = 1.25)
```

Creates a recovery space query derived from an existing [`CharacterControllerSettings`](/reference/smoke-physics/charactercontrollersettings/).

## Operators

```csharp
public static bool operator !=(CharacterRecoverySpaceQuery left, CharacterRecoverySpaceQuery right)
public static bool operator ==(CharacterRecoverySpaceQuery left, CharacterRecoverySpaceQuery right)
```

## Related types

[`CharacterController`](/reference/smoke-physics/charactercontroller/), [`CharacterControllerSettings`](/reference/smoke-physics/charactercontrollersettings/), [`CollisionLayer`](/reference/smoke-physics/collisionlayer/)
