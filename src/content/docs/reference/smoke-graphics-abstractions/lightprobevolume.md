---
title: "LightProbeVolume"
description: "Regular 3D world-space grid of L2 spherical-harmonic light probes providing diffuse global illumination via trilinear interpolation and smooth box-boundary blending."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/LightProbeVolume.cs)

Regular 3D world-space grid of L2 spherical-harmonic light probes providing diffuse global illumination via trilinear interpolation and smooth box-boundary blending. Portable and usable headlessly.

```csharp
public sealed class LightProbeVolume
```

## Constructors

```csharp
public LightProbeVolume(Vector3 boundsMin, Vector3 boundsMax, int countX, int countY, int countZ, ReadOnlySpan<SphericalHarmonicsL2> probes, float intensity = 1, float blendDistance = 2)
```

## Fields

### MaxProbes

```csharp
public const int MaxProbes = 4096
```

Maximum number of probes supported in a single volume (`CountX * CountY * CountZ`).

## Properties

```csharp
public Vector3 BoundsMin { get; }
public Vector3 BoundsMax { get; }
public int CountX { get; }
public int CountY { get; }
public int CountZ { get; }
public float Intensity { get; }
public float BlendDistance { get; }
public int ProbeCount { get; }
public ReadOnlySpan<SphericalHarmonicsL2> Probes { get; }
```

## Methods

### ProbeIndex(int, int, int)

```csharp
public int ProbeIndex(int x, int y, int z)
```

Returns the flat probe index for grid coordinates (`x`, `y`, `z`).

### GetProbePosition(int, int, int)

```csharp
public Vector3 GetProbePosition(int x, int y, int z)
```

Returns the world-space position of grid probe (`x`, `y`, `z`).

### ComputeProbePosition(Vector3, Vector3, int, int, int, int, int, int)

```csharp
public static Vector3 ComputeProbePosition(Vector3 boundsMin, Vector3 boundsMax, int countX, int countY, int countZ, int x, int y, int z)
```

Computes the world-space position of a probe cell without requiring an allocated volume.

### ComputeWeight(Vector3)

```csharp
public float ComputeWeight(Vector3 worldPosition)
```

Evaluates the smooth influence weight in `[0, 1]` inside `[BoundsMin, BoundsMax]`, fading linearly over [`LightProbeVolume.BlendDistance`](/reference/smoke-graphics-abstractions/lightprobevolume/) from the outer boundary. Allocation-free.

### SampleSh(Vector3)

```csharp
public SphericalHarmonicsL2 SampleSh(Vector3 worldPosition)
```

Trilinearly interpolates the eight surrounding grid probes at `worldPosition`, clamping coordinates to the volume boundaries. Allocation-free.

### EvaluateIrradiance(Vector3, Vector3)

```csharp
public Vector3 EvaluateIrradiance(Vector3 worldPosition, Vector3 normal)
```

Evaluates scaled diffuse irradiance divided by π at `worldPosition` for a unit `normal`, clamped to volume boundaries. Allocation-free.

### TrySample(Vector3, Vector3, out Vector3, out float)

```csharp
public bool TrySample(Vector3 worldPosition, Vector3 normal, out Vector3 irradiance, out float weight)
```

Samples diffuse irradiance and its smooth box blend weight at `worldPosition`. Returns `false` with zero weight when outside the volume. Allocation-free.

### EvaluateBlended(ReadOnlySpan&lt;LightProbeVolume>, Vector3, Vector3, Vector3)

```csharp
public static Vector3 EvaluateBlended(ReadOnlySpan<LightProbeVolume> volumes, Vector3 worldPosition, Vector3 normal, Vector3 fallbackIrradiance)
```

Blends diffuse irradiance across one or more overlapping volumes with `fallbackIrradiance` (for example outdoor sky irradiance). Allocation-free.

## Related types

[`SphericalHarmonicsL2`](/reference/smoke-graphics-abstractions/sphericalharmonicsl2/)
