---
title: "ParticleFlipbookConfig"
description: "Grid layout and playback settings for flipbook texture atlas animation on particles."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ParticleSystem.cs)

Grid layout and playback settings for flipbook texture atlas animation on particles.

```csharp
public readonly struct ParticleFlipbookConfig : IEquatable<ParticleFlipbookConfig>
```

## Constructors

```csharp
public ParticleFlipbookConfig()
```

## Fields

```csharp
public const int MaxGridDimension = 16
```

## Properties

### Columns

```csharp
public int Columns { get; init; }
```

Number of horizontal cells in the texture atlas (1..16).

### Rows

```csharp
public int Rows { get; init; }
```

Number of vertical cells in the texture atlas (1..16).

### FrameCount

```csharp
public int FrameCount { get; init; }
```

Total active frames in the atlas; 0 or negative uses `Columns * Rows`.

### FramesPerSecond

```csharp
public float FramesPerSecond { get; init; }
```

Playback rate in frames per second; 0 maps the full frame sequence across the particle's lifetime.

### Loop

```csharp
public bool Loop { get; init; }
```

Whether playback wraps around when [`ParticleFlipbookConfig.FramesPerSecond`](/reference/smoke-graphics-abstractions/particleflipbookconfig/) advances past the last frame.

### BlendFrames

```csharp
public bool BlendFrames { get; init; }
```

Whether consecutive flipbook frames cross-fade smoothly in the shader.

### RandomStartFrame

```csharp
public bool RandomStartFrame { get; init; }
```

Randomizes the starting frame per emitted particle.

### IsEnabled

```csharp
public bool IsEnabled { get; }
```

True when the atlas defines more than a single cell.

### EffectiveFrameCount

```csharp
public int EffectiveFrameCount { get; }
```

Effective number of frames clamped to `[1, ClampedColumns * ClampedRows]`.

Signatures without a description:

```csharp
public int ClampedColumns { get; }
public int ClampedRows { get; }
```

## Methods

### Evaluate(float, float, float)

```csharp
public FlipbookFrameSample Evaluate(float ageSeconds, float lifetimeSeconds, float startFrameOffset = 0)
```

Evaluates the current frame, next frame, blend factor, UV rects, and packed GPU word.

### ComputeUvRect(int, int, int)

```csharp
public static Vector4 ComputeUvRect(int columns, int rows, int frameIndex)
```

Computes `(uMin, vMin, uScale, vScale)` for a cell index in row-major order.

### PackFrame(int, int, int, int, float)

```csharp
public static uint PackFrame(int columns, int rows, int frameIndex, int nextFrameIndex, float blendFactor)
```

Packs grid dimensions (1..16), current frame (0..255), next frame (0..255), and blend factor (0..1) into one 32-bit word. Returns 0 for a 1x1 grid so the GPU shader skips flipbook evaluation with zero overhead.

### UnpackFrame(uint, out int, out int, out int, out int, out float)

```csharp
public static bool UnpackFrame(uint packed, out int columns, out int rows, out int frameIndex, out int nextFrameIndex, out float blendFactor)
```

Unpacks a 32-bit flipbook word created by [`ParticleFlipbookConfig.PackFrame`](/reference/smoke-graphics-abstractions/particleflipbookconfig/).

## Operators

```csharp
public static bool operator !=(ParticleFlipbookConfig left, ParticleFlipbookConfig right)
public static bool operator ==(ParticleFlipbookConfig left, ParticleFlipbookConfig right)
```

## Related types

[`FlipbookFrameSample`](/reference/smoke-graphics-abstractions/flipbookframesample/)
