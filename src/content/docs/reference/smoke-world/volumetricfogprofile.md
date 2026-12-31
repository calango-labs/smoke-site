---
title: "VolumetricFogProfile"
description: "How the weather and the hour thicken the volumetric fog."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/VolumetricFogWeather.cs)

How the weather and the hour thicken the volumetric fog. The game supplies the medium and its tuning.

```csharp
public sealed record VolumetricFogProfile : IEquatable<VolumetricFogProfile>
```

## Constructors

```csharp
public VolumetricFogProfile()
```

## Properties

### Medium

```csharp
public VolumetricFogSettings Medium { get; init; }
```

The fog of a dry, clear afternoon. Its density is the least the fog gets.

### RainDensity

```csharp
public float RainDensity { get; init; }
```

Extinction per metre that full rain over the camera adds.

### OvercastDensity

```csharp
public float OvercastDensity { get; init; }
```

Extinction per metre that a fully overcast regime adds.

### MorningMistDensity

```csharp
public float MorningMistDensity { get; init; }
```

Extinction per metre that the morning mist adds at its peak.

### InversionDensity

```csharp
public float InversionDensity { get; init; }
```

Extra extinction per metre added by calm dawn valley-floor thermal inversion.

### InversionCeilingMeters

```csharp
public float InversionCeilingMeters { get; init; }
```

World-space altitude (meters) below which thermal inversion peaks.

### InversionTransitionMeters

```csharp
public float InversionTransitionMeters { get; init; }
```

Height range (meters) over which thermal inversion fades out above [`VolumetricFogProfile.InversionCeilingMeters`](/reference/smoke-world/volumetricfogprofile/).

### InversionStartHour

```csharp
public float InversionStartHour { get; init; }
```

Hour of the day (0..24) when thermal inversion mist begins.

### InversionEndHour

```csharp
public float InversionEndHour { get; init; }
```

Hour of the day (0..24) when thermal inversion mist dissipates.

### InversionMaxWindMps

```csharp
public float InversionMaxWindMps { get; init; }
```

Wind speed (m/s) above which thermal inversion is fully dispersed.

### MorningMistHour

```csharp
public float MorningMistHour { get; init; }
```

Hour of the day, 0 to 24, at which the morning mist peaks.

### MorningMistHours

```csharp
public float MorningMistHours { get; init; }
```

Hours from the peak at which the mist has fallen to 37%.

### ResponseSeconds

```csharp
public float ResponseSeconds { get; init; }
```

Time constant, in seconds, with which the density follows the weather.

## Methods

### DensityAt(float, float, float)

```csharp
public float DensityAt(float hours, float rain, float overcast)
```

Extinction per metre at `hours` under `rain` and `overcast`, both 0 to 1.

### DensityAt(float, float, float, float, float)

```csharp
public float DensityAt(float hours, float rain, float overcast, float cameraAltitudeMeters, float windSpeedMps)
```

Extinction per metre including calm dawn valley-floor thermal inversion.

## Operators

```csharp
public static bool operator !=(VolumetricFogProfile? left, VolumetricFogProfile? right)
public static bool operator ==(VolumetricFogProfile? left, VolumetricFogProfile? right)
```

## Related types

[`VolumetricFogSettings`](/reference/smoke-graphics-abstractions/volumetricfogsettings/)
