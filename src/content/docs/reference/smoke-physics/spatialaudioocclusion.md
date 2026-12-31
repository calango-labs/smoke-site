---
title: "SpatialAudioOcclusion"
description: "Samples physical obstruction and enclosure geometry between an audio listener and source."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/SpatialAudioOcclusion.cs)

Samples physical obstruction and enclosure geometry between an audio listener and source.

```csharp
public static class SpatialAudioOcclusion
```

## Methods

### EvaluateWithOpenings(IRaycastSource?, Vector3, Vector3, float, float, float, float)

```csharp
public static float EvaluateWithOpenings(IRaycastSource? physicsWorld, Vector3 listenerPosition, Vector3 sourcePosition, float nearDistance, float sourceMargin, float blockedAmount, float portalProbeOffsetMeters = 1.1)
```

Evaluates static occlusion along the direct line of sight and probes adjacent lateral openings so sound leaks through open doorways or windows with reduced muffling.

### HasLateralOpeningBypass(IRaycastSource, Vector3, Vector3, Vector3, float, Vector3, float, float, CollisionLayer)

```csharp
public static bool HasLateralOpeningBypass(IRaycastSource physicsWorld, Vector3 origin, Vector3 target, Vector3 unitDir, float hitDistance, Vector3 hitPosition, float portalProbeOffsetMeters, float targetMargin, CollisionLayer occlusionMask)
```

Returns true when either horizontal side around the line between `origin` and `target` has a clear two-segment acoustic path around an adjacent opening.

### IsCovered(IRaycastSource?, Vector3, float)

```csharp
public static bool IsCovered(IRaycastSource? physicsWorld, Vector3 listenerPosition, float probeMeters)
```

True when static world geometry sits within `probeMeters` straight above the listener.

### SampleInteriorConfinement(IRaycastSource?, Vector3, float, float)

```csharp
public static InteriorAcousticProbe SampleInteriorConfinement(IRaycastSource? physicsWorld, Vector3 origin, float ceilingProbeMeters = 8, float wallProbeMeters = 14)
```

Probes ceiling height and 8 horizontal static-geometry rays around `origin` to quantify interior confinement, open-portal ratio, and room vs. hall geometry without heap allocations.

Signatures without a description:

```csharp
public static float Evaluate(IRaycastSource? physicsWorld, Vector3 listenerPosition, Vector3 sourcePosition, float nearDistance, float sourceMargin, float blockedAmount)
```

## Related types

[`CollisionLayer`](/reference/smoke-physics/collisionlayer/), [`IRaycastSource`](/reference/smoke-physics/iraycastsource/), [`InteriorAcousticProbe`](/reference/smoke-physics/interioracousticprobe/)
