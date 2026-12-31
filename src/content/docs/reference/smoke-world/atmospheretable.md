---
title: "AtmosphereTable"
description: "Precomputed atmosphere lookup indexed by elevation bucket and regime ID so per-frame updates allocate nothing."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/SolarLighting.cs)

Precomputed atmosphere lookup indexed by elevation bucket and regime ID so per-frame updates allocate nothing.

```csharp
public sealed class AtmosphereTable
```

## Constructors

```csharp
public AtmosphereTable(float fogStart, float fogEnd, ReadOnlySpan<float> overcastByRegimeId, SolarLightingProfile? profile = null, Func<ViewportAtmosphere, ViewportAtmosphere>? adjust = null)
```

## Fields

```csharp
public const float MinElevationDegrees = -12
public const float MaxElevationDegrees = 80
public const float StepDegrees = 0.5
```

## Methods

```csharp
public ViewportAtmosphere Get(float elevationDegrees, int regimeId)
```

## Related types

[`ViewportAtmosphere`](/reference/smoke-graphics-abstractions/viewportatmosphere/), [`SolarLightingProfile`](/reference/smoke-world/solarlightingprofile/)
