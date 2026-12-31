---
title: "FlipbookFrameSample"
description: "Evaluated flipbook atlas sample for a single particle at a point in its lifetime."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ParticleSystem.cs)

Evaluated flipbook atlas sample for a single particle at a point in its lifetime.

```csharp
public readonly struct FlipbookFrameSample : IEquatable<FlipbookFrameSample>
```

## Constructors

### FlipbookFrameSample(int, int, float, Vector4, Vector4, uint)

```csharp
public FlipbookFrameSample(int FrameIndex, int NextFrameIndex, float BlendFactor, Vector4 CurrentUvRect, Vector4 NextUvRect, uint PackedGpuFrame)
```

Evaluated flipbook atlas sample for a single particle at a point in its lifetime.

## Properties

```csharp
public int FrameIndex { get; init; }
public int NextFrameIndex { get; init; }
public float BlendFactor { get; init; }
public Vector4 CurrentUvRect { get; init; }
public Vector4 NextUvRect { get; init; }
public uint PackedGpuFrame { get; init; }
```

## Methods

### TransformUv(Vector2)

```csharp
public Vector2 TransformUv(Vector2 uv)
```

Transforms a normalized quad UV in `[0, 1]` into the current atlas cell UV.

### TransformNextUv(Vector2)

```csharp
public Vector2 TransformNextUv(Vector2 uv)
```

Transforms a normalized quad UV in `[0, 1]` into the next atlas cell UV for cross-fading.

## Operators

```csharp
public static bool operator !=(FlipbookFrameSample left, FlipbookFrameSample right)
public static bool operator ==(FlipbookFrameSample left, FlipbookFrameSample right)
```
