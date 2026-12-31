---
title: "ViewportRainCloud"
description: "World-space rain footprint and cloud base rendered above it."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ViewportRainCloud.cs)

World-space rain footprint and cloud base rendered above it. The default value disables the cloud.

```csharp
public readonly struct ViewportRainCloud : IEquatable<ViewportRainCloud>
```

## Constructors

### ViewportRainCloud(Vector2, Vector2, float, float)

```csharp
public ViewportRainCloud(Vector2 Center, Vector2 Radii, float BaseAltitude, float Intensity)
```

World-space rain footprint and cloud base rendered above it. The default value disables the cloud.

## Fields

### MaxCells

```csharp
public const int MaxCells = 12
```

Maximum number of concurrent convective rain cells packed into sky/scene uniforms.

## Properties

### HazeLuminance

```csharp
public float HazeLuminance { get; init; }
```

Linear brightness of the cell's distant haze under the current daylight.

Signatures without a description:

```csharp
public Vector2 Center { get; init; }
public Vector2 Radii { get; init; }
public float BaseAltitude { get; init; }
public float Intensity { get; init; }
public bool IsActive { get; }
```

## Methods

### PackCell(Vector2, float, float)

```csharp
public static Vector4 PackCell(Vector2 center, float radiusMeters, float density)
```

Packs a rain cell into shader layout `(centerX, centerZ, radius, density)`.

### CopyClampedCells(ReadOnlySpan&lt;Vector4>, Span&lt;Vector4>)

```csharp
public static int CopyClampedCells(ReadOnlySpan<Vector4> source, Span<Vector4> destination)
```

Copies and clamps valid active rain cells (radius > 0 and density > 0) up to [`ViewportRainCloud.MaxCells`](/reference/smoke-graphics-abstractions/viewportraincloud/).

## Operators

```csharp
public static bool operator !=(ViewportRainCloud left, ViewportRainCloud right)
public static bool operator ==(ViewportRainCloud left, ViewportRainCloud right)
```
