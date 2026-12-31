---
title: "AnatomicalPoseInspector"
description: "Allocation-free anatomical joint envelope and non-neighbor capsule self-intersection inspector."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/AnatomicalPoseInspector.cs)

Allocation-free anatomical joint envelope and non-neighbor capsule self-intersection inspector.

```csharp
public sealed class AnatomicalPoseInspector
```

## Fields

```csharp
public const float MaxKneeFlexionDegrees = 145
public const float MaxElbowFlexionDegrees = 150
public const float MaxShoulderElevationDegrees = 160
public const float KneeInversionMinFlexionDegrees = 5
```

## Methods

### Evaluate(ReadOnlySpan&lt;Matrix4x4>)

```csharp
public AnatomicalPoseDiagnostics Evaluate(ReadOnlySpan<Matrix4x4> modelTransforms)
```

Evaluates joint limits and capsule self-intersections from model-space transforms. Allocation-free.

Signatures without a description:

```csharp
public static AnatomicalPoseInspector? TryCreate(Skeleton skeleton)
```

## Related types

[`AnatomicalPoseDiagnostics`](/reference/smoke-animation/anatomicalposediagnostics/), [`Skeleton`](/reference/smoke-animation/skeleton/)
