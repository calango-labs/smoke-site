---
title: "SphericalHarmonicsL2"
description: "Nine L2 real spherical-harmonic RGB irradiance coefficients (bands 0 to 2), using the same axis order (L00, L1-1 (y), L10 (z), L11 (x), L2-2 (xy), L2-1 (yz), L20 (3z²-1), L21 (xz), L22 (x²-y²)) and pre-applied cosine-lobe factors (1, 2/3, 1/4) as SkyIrradiance."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/LightProbeVolume.cs)

Nine L2 real spherical-harmonic RGB irradiance coefficients (bands 0 to 2), using the same axis order (`L00, L1-1 (y), L10 (z), L11 (x), L2-2 (xy), L2-1 (yz), L20 (3z²-1), L21 (xz), L22 (x²-y²)`) and pre-applied cosine-lobe factors (`1, 2/3, 1/4`) as [`SkyIrradiance`](/reference/smoke-graphics-abstractions/skyirradiance/). Evaluating for a unit normal returns diffuse irradiance divided by π.

```csharp
public readonly struct SphericalHarmonicsL2 : IEquatable<SphericalHarmonicsL2>
```

## Constructors

```csharp
public SphericalHarmonicsL2(Vector3 c0, Vector3 c1, Vector3 c2, Vector3 c3, Vector3 c4, Vector3 c5, Vector3 c6, Vector3 c7, Vector3 c8)
```

## Fields

### CoefficientCount

```csharp
public const int CoefficientCount = 9
```

Number of RGB SH coefficients (bands 0 to 2).

Signatures without a description:

```csharp
public readonly Vector3 C0
public readonly Vector3 C1
public readonly Vector3 C2
public readonly Vector3 C3
public readonly Vector3 C4
public readonly Vector3 C5
public readonly Vector3 C6
public readonly Vector3 C7
public readonly Vector3 C8
```

## Properties

```csharp
public static SphericalHarmonicsL2 Zero { get; }
public Vector3 this[int index] { get; }
```

## Methods

### FromConstant(Vector3)

```csharp
public static SphericalHarmonicsL2 FromConstant(Vector3 color)
```

Creates an isotropic L0 probe whose [`SphericalHarmonicsL2.Evaluate`](/reference/smoke-graphics-abstractions/sphericalharmonicsl2/) returns `color` for every normal.

### FromSpan(ReadOnlySpan&lt;Vector3>)

```csharp
public static SphericalHarmonicsL2 FromSpan(ReadOnlySpan<Vector3> coefficients)
```

Creates an SH probe from a span of at least nine RGB coefficients.

### FromSkyIrradiance(ViewportAtmosphere, in DirectionalLight)

```csharp
public static SphericalHarmonicsL2 FromSkyIrradiance(ViewportAtmosphere atmosphere, in DirectionalLight light)
```

Projects the procedural sky and sun model from [`SkyIrradiance`](/reference/smoke-graphics-abstractions/skyirradiance/) into an L2 SH probe.

### CopyTo(Span&lt;Vector3>)

```csharp
public void CopyTo(Span<Vector3> destination)
```

Copies the nine RGB coefficients into `destination`.

### EvaluateBasis(Vector3, Span&lt;float>)

```csharp
public static void EvaluateBasis(Vector3 direction, Span<float> basis)
```

Writes the nine real L2 SH basis values for a unit direction into `basis`.

### CosineLobe(int)

```csharp
public static float CosineLobe(int coefficient)
```

Returns the cosine-lobe convolution factor divided by π for SH coefficient index 0..8.

### Evaluate(Vector3)

```csharp
public Vector3 Evaluate(Vector3 normal)
```

Evaluates diffuse irradiance divided by π for a unit surface normal, clamped to non-negative RGB. Allocation-free.

### EvaluateUnclamped(Vector3)

```csharp
public Vector3 EvaluateUnclamped(Vector3 normal)
```

Evaluates the raw L2 SH sum for a unit surface normal without clamping negative ringing.

### AddSample(Vector3, Vector3, float)

```csharp
public SphericalHarmonicsL2 AddSample(Vector3 direction, Vector3 radiance, float solidAngle)
```

Projects a radiance sample coming from unit direction `direction` covering `solidAngle` steradians and adds it to this probe with cosine-lobe convolution applied.

### AddDirectionalImpulse(Vector3, Vector3)

```csharp
public SphericalHarmonicsL2 AddDirectionalImpulse(Vector3 direction, Vector3 irradiance)
```

Projects an impulse of integrated radiance (`radiance * solidAngle`) from unit direction `direction` and adds it to this probe with cosine-lobe convolution applied.

Signatures without a description:

```csharp
public static SphericalHarmonicsL2 Add(in SphericalHarmonicsL2 a, in SphericalHarmonicsL2 b)
public static SphericalHarmonicsL2 Scale(in SphericalHarmonicsL2 sh, float factor)
public static SphericalHarmonicsL2 Lerp(in SphericalHarmonicsL2 a, in SphericalHarmonicsL2 b, float t)
```

## Operators

```csharp
public static SphericalHarmonicsL2 operator +(SphericalHarmonicsL2 left, SphericalHarmonicsL2 right)
public static SphericalHarmonicsL2 operator *(SphericalHarmonicsL2 sh, float factor)
public static SphericalHarmonicsL2 operator *(float factor, SphericalHarmonicsL2 sh)
public static bool operator ==(SphericalHarmonicsL2 left, SphericalHarmonicsL2 right)
public static bool operator !=(SphericalHarmonicsL2 left, SphericalHarmonicsL2 right)
```

## Related types

[`DirectionalLight`](/reference/smoke-graphics-abstractions/directionallight/), [`ViewportAtmosphere`](/reference/smoke-graphics-abstractions/viewportatmosphere/)
