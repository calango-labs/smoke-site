---
title: "SensoryQueries"
description: "Allocation-free sensory queries over relative positions and caller-supplied signal conditions."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Perception`](/reference/smoke-perception/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Perception/SensoryQueries.cs)

Allocation-free sensory queries over relative positions and caller-supplied signal conditions.

```csharp
public static class SensoryQueries
```

## Methods

### EvaluateScentConcentration(Vector3, float, float, Vector3, float, float)

```csharp
public static float EvaluateScentConcentration(Vector3 offsetFromSource, float rangeMeters, float strength, Vector3 windDirection, float windSpeedMetersPerSecond, float downwindExtensionFactor)
```

Evaluates the concentration of an airborne signal under calm or prevailing wind.

Signatures without a description:

```csharp
public static bool TryEvaluateVision(SightCone vision, Vector3 offset, Vector2 agentFacing, float visibilityFactor, float directLightIntensity, float lightSensitivity, out float confidence)
public static bool TryEvaluateHearing(HearingRange hearing, Vector3 offset, float intensity, float propagationRadiusMeters, float obstacleAttenuation, out float confidence)
```

## Related types

[`HearingRange`](/reference/smoke/hearingrange/), [`SightCone`](/reference/smoke/sightcone/)
