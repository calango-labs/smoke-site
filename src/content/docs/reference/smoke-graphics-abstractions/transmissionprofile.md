---
title: "TransmissionProfile"
description: "Optical transmission, refraction, and Beer-Lambert volume attenuation parameters for glass, windows, and scopes."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MaterialProfiles.cs)

Optical transmission, refraction, and Beer-Lambert volume attenuation parameters for glass, windows, and scopes. Default values keep transmission disabled with zero runtime cost.

```csharp
public readonly struct TransmissionProfile : IEquatable<TransmissionProfile>
```

## Constructors

```csharp
public TransmissionProfile()
public TransmissionProfile(float factor, float ior = 1.5, float thickness = 0, Vector3? attenuationColor = null)
```

## Fields

```csharp
public const float DefaultIor = 1.5
public const float MinimumIor = 1
public const float MaximumIor = 2.5
```

## Properties

### Factor

```csharp
public float Factor { get; init; }
```

Fraction of non-metallic light transmitted through the surface in \[0, 1\]. Zero disables transmission.

### Ior

```csharp
public float Ior { get; init; }
```

Index of refraction in \[1.0, 2.5\] (1.0 = air, 1.333 = water, 1.5 = standard glass).

### Thickness

```csharp
public float Thickness { get; init; }
```

Optical thickness in metres (>= 0). Zero models thin-walled glass sheets.

### AttenuationColor

```csharp
public Vector3 AttenuationColor { get; init; }
```

Linear RGB attenuation tint in \[0, 1\] applied to transmitted light.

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
public static bool operator !=(TransmissionProfile left, TransmissionProfile right)
public static bool operator ==(TransmissionProfile left, TransmissionProfile right)
```
