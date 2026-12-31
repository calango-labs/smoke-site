---
title: "RainCellField"
description: "Allocation-free fixed-capacity pool of up to 12 mobile convective rain cells advected by wind, with 3-phase lifecycle (Nucleation -> Maturation -> Dissipation), radial rainfall zones, and distant thunder cues."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/RainCellField.cs)

Allocation-free fixed-capacity pool of up to 12 mobile convective rain cells advected by wind, with 3-phase lifecycle (Nucleation -> Maturation -> Dissipation), radial rainfall zones, and distant thunder cues.

```csharp
public struct RainCellField
```

## Fields

```csharp
public const int MaxRainCells = 12
```

## Properties

### LatestLightning

```csharp
public readonly LightningStrike LatestLightning { get; }
```

The last lightning a mature cell struck. Its light is seen at once; its thunder is polled later.

Signatures without a description:

```csharp
public readonly bool HasConfiguredBounds { get; }
public readonly int ActiveCount { get; }
```

## Methods

### SyncImmediateRegime(Vector2, float, bool)

```csharp
public void SyncImmediateRegime(Vector2 windDrift, float targetIntensity, bool isPrecipitationActive)
```

Synchronizes the primary anchor cell when a precipitation regime is activated or deactivated immediately, without advancing simulation time.

Signatures without a description:

```csharp
public void ConfigureBounds(Vector2 anchor, Vector2 cellRadii, float cloudAltitudeMeters, Vector2? worldMin = null, Vector2? worldMax = null)
public void Clear()
public bool TrySpawnCell(Vector2 center, Vector2 radii, float peakIntensity, float nucleationSeconds = 45, float matureSeconds = 180, float dissipationSeconds = 40, bool startMature = false)
public void Step(float deltaSeconds, Vector2 windVelocityXZ, float globalTargetIntensity, bool allowSpawning, bool syncPrimaryToTargetIntensity)
public readonly float SampleRainIntensity(Vector3 position)
public readonly float SampleCloudDensity(Vector3 position)
public readonly float SampleAtmosphere(Vector3 position)
public readonly bool TryGetDominantCloud(Vector3 referencePosition, out ViewportRainCloud cloud)
public bool TryPollDistantThunder(Vector3 listenerPosition, float deltaSeconds, out Vector3 thunderOrigin, out float distanceMeters, out float delaySeconds)
public readonly int CopyCells(Span<RainCell> destination)
public void RestoreCells(ReadOnlySpan<RainCell> savedCells)
```

## Related types

[`ViewportRainCloud`](/reference/smoke-graphics-abstractions/viewportraincloud/), [`LightningStrike`](/reference/smoke-world/lightningstrike/), [`RainCell`](/reference/smoke-world/raincell/)
