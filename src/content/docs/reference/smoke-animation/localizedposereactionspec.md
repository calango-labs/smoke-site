---
title: "LocalizedPoseReactionSpec"
description: "Parameters describing a transient localized pose reaction (e.g., directional flinch or limb kick)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/LocalizedPoseReaction.cs)

Parameters describing a transient localized pose reaction (e.g., directional flinch or limb kick).

```csharp
public readonly struct LocalizedPoseReactionSpec : IEquatable<LocalizedPoseReactionSpec>
```

## Constructors

### LocalizedPoseReactionSpec(int, Vector3, float, float, float, float, BoneMask?, int, float, Vector3)

```csharp
public LocalizedPoseReactionSpec(int PrimaryJoint, Vector3 ModelRotationAxis, float PeakAngleRadians, float AttackSeconds, float ReleaseSeconds, float Weight = 1, BoneMask? Mask = null, int AncestorDepth = 0, float AncestorFalloff = 0.5, Vector3 LocalTranslationKick = default)
```

Parameters describing a transient localized pose reaction (e.g., directional flinch or limb kick).

## Properties

```csharp
public int PrimaryJoint { get; init; }
public Vector3 ModelRotationAxis { get; init; }
public float PeakAngleRadians { get; init; }
public float AttackSeconds { get; init; }
public float ReleaseSeconds { get; init; }
public float Weight { get; init; }
public BoneMask? Mask { get; init; }
public int AncestorDepth { get; init; }
public float AncestorFalloff { get; init; }
public Vector3 LocalTranslationKick { get; init; }
```

## Operators

```csharp
public static bool operator !=(LocalizedPoseReactionSpec left, LocalizedPoseReactionSpec right)
public static bool operator ==(LocalizedPoseReactionSpec left, LocalizedPoseReactionSpec right)
```

## Related types

[`BoneMask`](/reference/smoke-animation/bonemask/)
