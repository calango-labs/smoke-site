---
title: "LakeWater"
description: "Look of the built-in lake surface: wind waves, refraction, depth tint, shore foam and traced reflections."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/LakeWater.cs)

Look of the built-in lake surface: wind waves, refraction, depth tint, shore foam and traced reflections. Register it with [`IMaterialShaderRegistry.RegisterLakeWaterShader`](/reference/smoke-graphics-abstractions/imaterialshaderregistry/) and set the three parameter vectors on the water material.

```csharp
public readonly struct LakeWater : IEquatable<LakeWater>
```

## Properties

### WaveScale

```csharp
public required float WaveScale { get; init; }
```

Size of the waves. Larger values make them shorter.

### Refraction

```csharp
public required float Refraction { get; init; }
```

How far the waves displace the bottom seen through the water, in screen fractions.

### Caustics

```csharp
public required float Caustics { get; init; }
```

Brightness of the sunlight focused on a shallow bottom.

### Absorption

```csharp
public required float Absorption { get; init; }
```

Light lost per metre of water. Larger values hide the bottom sooner.

### FresnelExponent

```csharp
public required float FresnelExponent { get; init; }
```

Exponent of the Fresnel curve. Smaller values reflect more when seen from above.

### Params0

```csharp
public Vector4 Params0 { get; }
```

Value for [`MeshMaterial.CustomParams0`](/reference/smoke-graphics-abstractions/meshmaterial/).

### Params1

```csharp
public Vector4 Params1 { get; }
```

Value for [`MeshMaterial.CustomParams1`](/reference/smoke-graphics-abstractions/meshmaterial/).

### Params2

```csharp
public Vector4 Params2 { get; }
```

Value for [`MeshMaterial.CustomParams2`](/reference/smoke-graphics-abstractions/meshmaterial/).

Signatures without a description:

```csharp
public required float WaveSpeed { get; init; }
public required Vector3 ShallowTint { get; init; }
public required Vector3 DeepTint { get; init; }
```

## Operators

```csharp
public static bool operator !=(LakeWater left, LakeWater right)
public static bool operator ==(LakeWater left, LakeWater right)
```
