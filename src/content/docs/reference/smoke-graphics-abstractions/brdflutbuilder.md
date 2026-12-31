---
title: "BrdfLutBuilder"
description: "Generates a 256×256 split-sum GGX BRDF integration lookup table (scale, bias in FP16 RG) using Hammersley importance sampling."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ReflectionProbe.cs)

Generates a 256×256 split-sum GGX BRDF integration lookup table (scale, bias in FP16 RG) using Hammersley importance sampling.

```csharp
public static class BrdfLutBuilder
```

## Fields

```csharp
public const int DefaultResolution = 256
```

## Methods

```csharp
public static void GenerateR16G16Sfloat(Span<Half> destinationRgPairs, int resolution = 256)
public static (float Scale, float Bias) IntegrateBrdf(float nDotV, float roughness)
```
