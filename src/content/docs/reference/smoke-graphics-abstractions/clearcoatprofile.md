---
title: "ClearcoatProfile"
description: "Secondary dielectric clearcoat lobe parameters for car paint, lacquered wood, and glazed finishes."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MaterialProfiles.cs)

Secondary dielectric clearcoat lobe parameters for car paint, lacquered wood, and glazed finishes. Default values keep the lobe disabled with zero runtime cost.

```csharp
public readonly struct ClearcoatProfile : IEquatable<ClearcoatProfile>
```

## Constructors

```csharp
public ClearcoatProfile()
public ClearcoatProfile(float strength, float roughness = 0.1)
```

## Fields

```csharp
public const float DefaultRoughness = 0.1
public const float MinimumRoughness = 0.04
```

## Properties

### Strength

```csharp
public float Strength { get; init; }
```

Clearcoat intensity in \[0, 1\]. Zero disables the clearcoat lobe.

### Roughness

```csharp
public float Roughness { get; init; }
```

Microfacet roughness of the clearcoat layer in \[0, 1\] (clamped to \[0.04, 1\] on the GPU).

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
public static bool operator !=(ClearcoatProfile left, ClearcoatProfile right)
public static bool operator ==(ClearcoatProfile left, ClearcoatProfile right)
```
