---
title: "GrassFieldDescription"
description: "Grass over a heightfield that starts at the world origin."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/GrassField.cs)

Grass over a heightfield that starts at the world origin. The renderer places the blades on the GPU every frame, so its cost follows the camera and not the size of the world.

```csharp
public sealed record GrassFieldDescription : IEquatable<GrassFieldDescription>
```

## Constructors

### GrassFieldDescription(GrassFieldStyle, ReadOnlyMemory&lt;ushort>, int, int, Vector2, float, float, ReadOnlyMemory&lt;byte>, int, float)

```csharp
public GrassFieldDescription(GrassFieldStyle Style, ReadOnlyMemory<ushort> Heights, int Width, int Depth, Vector2 HeightStep, float MinHeight, float HeightRange, ReadOnlyMemory<byte> Cover, int CoverSize, float CoverStep)
```

Grass over a heightfield that starts at the world origin. The renderer places the blades on the GPU every frame, so its cost follows the camera and not the size of the world.

- `Heights`: Row-major 16-bit heights, `Width` by `Depth`.
- `Cover`: Row-major grass cover, 0-255, on a square grid of `CoverSize` samples.

## Fields

### MaxInteractors

```csharp
public const int MaxInteractors = 8
```

The most objects that can push the blades aside at once.

## Properties

### Heights

```csharp
public ReadOnlyMemory<ushort> Heights { get; init; }
```

Row-major 16-bit heights, `Width` by `Depth`.

### Cover

```csharp
public ReadOnlyMemory<byte> Cover { get; init; }
```

Row-major grass cover, 0-255, on a square grid of `CoverSize` samples.

Signatures without a description:

```csharp
public GrassFieldStyle Style { get; init; }
public int Width { get; init; }
public int Depth { get; init; }
public Vector2 HeightStep { get; init; }
public float MinHeight { get; init; }
public float HeightRange { get; init; }
public int CoverSize { get; init; }
public float CoverStep { get; init; }
```

## Methods

```csharp
public void Validate()
```

## Operators

```csharp
public static bool operator !=(GrassFieldDescription? left, GrassFieldDescription? right)
public static bool operator ==(GrassFieldDescription? left, GrassFieldDescription? right)
```

## Related types

[`GrassFieldStyle`](/reference/smoke-graphics-abstractions/grassfieldstyle/)
