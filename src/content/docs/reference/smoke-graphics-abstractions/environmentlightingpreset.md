---
title: "EnvironmentLightingPreset"
description: "Bundled directional light and atmosphere presets for different times of day."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ViewportContracts.cs)

Bundled directional light and atmosphere presets for different times of day.

```csharp
public readonly struct EnvironmentLightingPreset : IEquatable<EnvironmentLightingPreset>
```

## Constructors

### EnvironmentLightingPreset(string, DirectionalLight, ViewportAtmosphere)

```csharp
public EnvironmentLightingPreset(string Name, DirectionalLight Light, ViewportAtmosphere Atmosphere)
```

Bundled directional light and atmosphere presets for different times of day.

## Properties

### GoldenHour

```csharp
public static EnvironmentLightingPreset GoldenHour { get; }
```

Warm golden-hour sun with long shadows, amber horizon scattering and cool slate-blue sky/ground ambient.

### DaylightScavenge

```csharp
public static EnvironmentLightingPreset DaylightScavenge { get; }
```

High daylight sun with crisp contrast, warm dry-earth bounce and light distant haze.

### OvercastDread

```csharp
public static EnvironmentLightingPreset OvercastDread { get; }
```

Cold overcast dread with dense low-lying ground mist in trenches and muted directional light.

### NightGloom

```csharp
public static EnvironmentLightingPreset NightGloom { get; }
```

Deep blue-black night moonlit gloom where danger and glowing outpost beacons stand out.

Signatures without a description:

```csharp
public string Name { get; init; }
public DirectionalLight Light { get; init; }
public ViewportAtmosphere Atmosphere { get; init; }
```

## Methods

### Lerp(EnvironmentLightingPreset, EnvironmentLightingPreset, float, string)

```csharp
public static EnvironmentLightingPreset Lerp(EnvironmentLightingPreset from, EnvironmentLightingPreset to, float t, string name = "Blended")
```

Smoothly blends between two environment lighting presets using perceptual Oklab color interpolation and shortest-arc light direction blending.

## Operators

```csharp
public static bool operator !=(EnvironmentLightingPreset left, EnvironmentLightingPreset right)
public static bool operator ==(EnvironmentLightingPreset left, EnvironmentLightingPreset right)
```

## Related types

[`DirectionalLight`](/reference/smoke-graphics-abstractions/directionallight/), [`ViewportAtmosphere`](/reference/smoke-graphics-abstractions/viewportatmosphere/)
