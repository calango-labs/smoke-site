---
title: "ViewportSwell"
description: "Four (kx, kz, angular speed, amplitude) harmonics."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ViewportContracts.cs)

Four (kx, kz, angular speed, amplitude) harmonics. The default disables displacement. Opt-in mesh UVs carry depth in X and a surface or bed tag in Y.

```csharp
public readonly struct ViewportSwell : IEquatable<ViewportSwell>
```

## Constructors

### ViewportSwell(Vector4, Vector4, Vector4, Vector4, float)

```csharp
public ViewportSwell(Vector4 First, Vector4 Second, Vector4 Third, Vector4 Fourth, float Seconds)
```

Four (kx, kz, angular speed, amplitude) harmonics. The default disables displacement. Opt-in mesh UVs carry depth in X and a surface or bed tag in Y.

## Fields

```csharp
public const float SurfaceTag = -4096
public const float BedTag = -4094
```

## Properties

### Refraction

```csharp
public bool Refraction { get; init; }
```

Copy opaque HDR colour and depth for screen-space transmission.

### Ripple0

```csharp
public Vector4 Ripple0 { get; init; }
```

Local waves as (world X, world Z, age in seconds, crest height in metres).

Signatures without a description:

```csharp
public Vector4 First { get; init; }
public Vector4 Second { get; init; }
public Vector4 Third { get; init; }
public Vector4 Fourth { get; init; }
public float Seconds { get; init; }
public Vector4 Ripple1 { get; init; }
public Vector4 Ripple2 { get; init; }
public Vector4 Ripple3 { get; init; }
```

## Operators

```csharp
public static bool operator !=(ViewportSwell left, ViewportSwell right)
public static bool operator ==(ViewportSwell left, ViewportSwell right)
```
