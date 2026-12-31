---
title: "VolumetricCloudSkyProfile"
description: "How the weather shapes the volumetric cloud layer."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/VolumetricCloudWeather.cs)

How the weather shapes the volumetric cloud layer. The game supplies the layer and its tuning.

```csharp
public sealed record VolumetricCloudSkyProfile : IEquatable<VolumetricCloudSkyProfile>
```

## Constructors

```csharp
public VolumetricCloudSkyProfile()
```

## Properties

### Layer

```csharp
public VolumetricCloudSettings Layer { get; init; }
```

The layer under a clear sky. Its coverage is the clear-sky coverage.

### OvercastCoverage

```csharp
public float OvercastCoverage { get; init; }
```

Coverage under a fully overcast regime.

### WindScale

```csharp
public float WindScale { get; init; }
```

Length of the noise wind for each metre per second of surface wind.

### RainCellPower

```csharp
public float RainCellPower { get; init; }
```

Density a fully condensed rain cell adds at its centre, through a cloud effector.

### RainCellSpread

```csharp
public float RainCellSpread { get; init; }
```

Radius of the cloud over a rain cell, in multiples of the cell's larger radius. A cumulonimbus is wider than its rain shaft.

### RainCellMinimumRadius

```csharp
public float RainCellMinimumRadius { get; init; }
```

Smallest radius of the cloud over a rain cell, in metres.

### CoverageResponseSeconds

```csharp
public float CoverageResponseSeconds { get; init; }
```

Time constant, in seconds, with which the coverage follows a change of regime or region.

### LeastLight

```csharp
public DirectionalLight LeastLight { get; init; }
```

The least light on the clouds, in the units of the scene light. Between sunset and moonrise the scene light goes out, but a layer kilometres up still catches the twilight; without a floor it turns black against the sky.

### SceneLightScale

```csharp
public float SceneLightScale { get; init; }
```

Share of the scene light the clouds take, so a strong sun on the ground does not burn the sky out.

### LightningColor

```csharp
public Vector3 LightningColor { get; init; }
```

Linear colour of a lightning flash inside the cloud of a rain cell.

### LightningIntensity

```csharp
public float LightningIntensity { get; init; }
```

Intensity of the cloud light at the peak of a lightning stroke. 0 turns the flashes off.

### LightningRadius

```csharp
public float LightningRadius { get; init; }
```

Reach of a lightning flash through the cloud, in metres.

### LightningSeconds

```csharp
public float LightningSeconds { get; init; }
```

How long a flash lasts, its strokes included, in seconds.

Signatures without a description:

```csharp
public CloudWindSpeeds WindSpeeds { get; init; }
```

## Methods

### LightningFlashAt(float, uint)

```csharp
public float LightningFlashAt(float elapsed, uint sequence)
```

Brightness of a flash, 0 to 1, `elapsed` seconds after its strike. A flash is two or three strokes that each fade in a few tens of milliseconds; `sequence` varies their timing from one strike to the next.

### LightningPosition(Vector3)

```csharp
public Vector3 LightningPosition(Vector3 strike)
```

Where a flash lights the cloud of a rain cell: over the strike, at the height of the cell's cloud.

### TryGetRainCellEffector(in RainCell, out VolumetricCloudEffector)

```csharp
public bool TryGetRainCellEffector(in RainCell cell, out VolumetricCloudEffector effector)
```

The effector that builds the cloud over a rain cell: centred in the lower third of the layer above the cell, sized from its radii, and as strong as the cell has condensed. Returns false for a cell with nothing to show.

### LayerAt(float)

```csharp
public VolumetricCloudSettings LayerAt(float overcast)
```

The layer at an overcast factor in \[0, 1\], between the clear and the overcast coverage.

## Operators

```csharp
public static bool operator !=(VolumetricCloudSkyProfile? left, VolumetricCloudSkyProfile? right)
public static bool operator ==(VolumetricCloudSkyProfile? left, VolumetricCloudSkyProfile? right)
```

## Related types

[`DirectionalLight`](/reference/smoke-graphics-abstractions/directionallight/), [`VolumetricCloudEffector`](/reference/smoke-graphics-abstractions/volumetriccloudeffector/), [`VolumetricCloudSettings`](/reference/smoke-graphics-abstractions/volumetriccloudsettings/), [`CloudWindSpeeds`](/reference/smoke-world/cloudwindspeeds/), [`RainCell`](/reference/smoke-world/raincell/)
