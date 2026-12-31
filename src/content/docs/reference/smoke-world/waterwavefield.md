---
title: "WaterWaveField"
description: "Wind-driven swell above a water level: four travelling sine waves, deterministic in position and time, with an analytic slope."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/WaterWaveField.cs)

Wind-driven swell above a water level: four travelling sine waves, deterministic in position and time, with an analytic slope. Callers add [`WaterWaveField.Height`](/reference/smoke-world/waterwavefield/) to the baked [`WaterDepthGrid.Level`](/reference/smoke-world/waterdepthgrid/) so swimming, buoyancy and splashes follow the same surface. Allocation-free and independent of rendering.

```csharp
public readonly struct WaterWaveField
```

## Constructors

### WaterWaveField(Vector2, float)

```csharp
public WaterWaveField(Vector2 windDirection, float strength)
```

- `windDirection`: Ground direction the wind blows towards. Any non-zero length.
- `strength`: 0 is a flat surface and 1 is the strongest swell.

## Properties

### MaximumHeight

```csharp
public float MaximumHeight { get; }
```

Largest possible offset from the water level, in metres.

Signatures without a description:

```csharp
public bool IsCalm { get; }
```

## Methods

### Harmonic(int)

```csharp
public Vector4 Harmonic(int index)
```

Horizontal wave vector, angular speed and scaled amplitude for a matching renderer.

### Height(float, float, float)

```csharp
public float Height(float x, float z, float seconds)
```

Surface offset from the water level at a world position and time.

### HeightRate(float, float, float)

```csharp
public float HeightRate(float x, float z, float seconds)
```

Vertical speed of the surface at a world position and time, in metres per second.

### Slope(float, float, float)

```csharp
public Vector2 Slope(float x, float z, float seconds)
```

Surface gradient (dh/dx, dh/dz) at a world position and time.
