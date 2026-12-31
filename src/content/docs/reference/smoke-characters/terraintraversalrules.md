---
title: "TerrainTraversalRules"
description: "Stateless, allocation-free terrain traversal modifiers for steep slopes and shallow water."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/TerrainTraversalRules.cs)

Stateless, allocation-free terrain traversal modifiers for steep slopes and shallow water.

```csharp
public static class TerrainTraversalRules
```

## Fields

```csharp
public const float MinShallowWaterDepthMeters = 0.08
public const float MaxShallowWaterDepthMeters = 1.22
```

## Methods

### ComputeSlopeSlideVelocity(Vector3, float, float)

```csharp
public static Vector2 ComputeSlopeSlideVelocity(Vector3 groundNormal, float maxWalkableSlopeDegrees = 42, float wetnessFactor = 0)
```

Computes horizontal downhill slide velocity when standing on a slope steeper than `maxWalkableSlopeDegrees` (reduced by up to 6 degrees when wet).

### ComputeShallowWaterDrag(float)

```csharp
public static ShallowWaterDrag ComputeShallowWaterDrag(float waterDepthMeters)
```

Returns movement drag and splash noise scaling for shallow water depth between 0.08 m and 1.22 m.

## Related types

[`ShallowWaterDrag`](/reference/smoke-characters/shallowwaterdrag/)
