---
title: "WeatherSensoryModulator"
description: "Allocation-free modulation of olfactory scent persistence/strength and acoustic propagation range under rainfall."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/WeatherCoupling.cs)

Allocation-free modulation of olfactory scent persistence/strength and acoustic propagation range under rainfall.

```csharp
public static class WeatherSensoryModulator
```

## Methods

### EvaluateScentDecayMultiplier(float)

```csharp
public static float EvaluateScentDecayMultiplier(float rainIntensity01)
```

Returns a decay multiplier in \[1, 4\] for outdoor scent trails and carcasses under rain: dry or trace rain (&lt;= 0.10) decays at 1x; moderate-to-heavy rain (>= 0.40) ramps up to 4x.

### EvaluateScentStrengthMultiplier(float)

```csharp
public static float EvaluateScentStrengthMultiplier(float rainIntensity01)
```

Returns a multiplier in \[0.25, 1\] attenuating airborne scent strength as precipitation washes out odorants.

### EvaluateAcousticRangeMultiplier(float)

```csharp
public static float EvaluateAcousticRangeMultiplier(float rainIntensity01)
```

Linearly attenuates acoustic propagation radius in \[0.55, 1\] as ambient rain volume increases.
