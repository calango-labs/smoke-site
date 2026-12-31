---
title: "SubsurfaceProfile"
description: "Wrap diffuse and backlit subsurface scattering parameters for skin, foliage, wax, and thin organics."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MaterialProfiles.cs)

Wrap diffuse and backlit subsurface scattering parameters for skin, foliage, wax, and thin organics. Default values keep subsurface scattering disabled with zero runtime cost.

```csharp
public readonly struct SubsurfaceProfile : IEquatable<SubsurfaceProfile>
```

## Constructors

```csharp
public SubsurfaceProfile()
public SubsurfaceProfile(float strength, Vector3 color, float wrap = 0.5)
```

## Fields

```csharp
public const float DefaultWrap = 0.5
```

## Properties

### Strength

```csharp
public float Strength { get; init; }
```

Subsurface scattering strength in \[0, 1\]. Zero disables subsurface evaluation.

### Wrap

```csharp
public float Wrap { get; init; }
```

Hemisphere wrap factor in \[0, 1\] controlling terminator softening and back-scatter spread.

### Color

```csharp
public Vector3 Color { get; init; }
```

Linear RGB scattering tint in \[0, 1\] applied to wrapped and backlit transmission.

Signatures without a description:

```csharp
public bool IsActive { get; }
```

## Methods

```csharp
public void Validate()
```

## Operators

```csharp
public static bool operator !=(SubsurfaceProfile left, SubsurfaceProfile right)
public static bool operator ==(SubsurfaceProfile left, SubsurfaceProfile right)
```
