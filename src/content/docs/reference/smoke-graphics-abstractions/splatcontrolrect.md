---
title: "SplatControlRect"
description: "World-space XZ rectangle (origin and size in metres) covered by a terrain splat control map."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MeshData.cs)

World-space XZ rectangle (origin and size in metres) covered by a terrain splat control map.

```csharp
public readonly struct SplatControlRect : IEquatable<SplatControlRect>
```

## Constructors

### SplatControlRect(float, float, float, float)

```csharp
public SplatControlRect(float OriginX, float OriginZ, float SizeX, float SizeZ)
```

World-space XZ rectangle (origin and size in metres) covered by a terrain splat control map.

## Properties

```csharp
public float OriginX { get; init; }
public float OriginZ { get; init; }
public float SizeX { get; init; }
public float SizeZ { get; init; }
```

## Operators

```csharp
public static bool operator !=(SplatControlRect left, SplatControlRect right)
public static bool operator ==(SplatControlRect left, SplatControlRect right)
```
