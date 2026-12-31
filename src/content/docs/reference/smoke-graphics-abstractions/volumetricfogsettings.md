---
title: "VolumetricFogSettings"
description: "Participating medium near the camera, lit by the scene's directional light through its shadows, by the sky ambient and by local lights."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/VolumetricFog.cs)

Participating medium near the camera, lit by the scene's directional light through its shadows, by the sky ambient and by local lights. Distances are metres and colours are linear.

```csharp
public readonly struct VolumetricFogSettings : IEquatable<VolumetricFogSettings>
```

## Constructors

```csharp
public VolumetricFogSettings()
```

## Properties

### Density

```csharp
public float Density { get; init; }
```

Extinction per metre at the camera's height. 0.0025 leaves 85% of the light after 64 m.

### Albedo

```csharp
public Vector3 Albedo { get; init; }
```

Share of the extinguished light that scatters, per channel. Below one the fog also absorbs.

### Anisotropy

```csharp
public float Anisotropy { get; init; }
```

Henyey-Greenstein asymmetry: 0 scatters evenly, toward 1 the fog glows around the light.

### HeightFalloff

```csharp
public float HeightFalloff { get; init; }
```

How fast the density falls with height above the camera, per metre. 0 keeps it even.

### Range

```csharp
public float Range { get; init; }
```

Distance the volume covers. Past it the scene keeps its distance fog only.

### AmbientStrength

```csharp
public float AmbientStrength { get; init; }
```

Scale of the sky ambient the fog scatters. 0 lights it only by the sun and the local lights.

### LocalLightStrength

```csharp
public float LocalLightStrength { get; init; }
```

Scale of the local lights, such as a flashlight, in the fog.

### SkyAffect

```csharp
public float SkyAffect { get; init; }
```

Share of the fog that covers the sky, 0 to 1. The sky already carries its own horizon haze.

### TemporalBlend

```csharp
public float TemporalBlend { get; init; }
```

Share of the reprojected history kept each frame, which smooths the per-frame jitter of the samples.

## Methods

```csharp
public void Validate()
```

## Operators

```csharp
public static bool operator !=(VolumetricFogSettings left, VolumetricFogSettings right)
public static bool operator ==(VolumetricFogSettings left, VolumetricFogSettings right)
```
