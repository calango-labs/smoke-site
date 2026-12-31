---
title: "TextureMipResidencyState"
description: "Current residency and priority snapshot of a tracked texture slot."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/TextureMipStreaming.cs)

Current residency and priority snapshot of a tracked texture slot.

```csharp
public readonly struct TextureMipResidencyState : IEquatable<TextureMipResidencyState>
```

## Constructors

### TextureMipResidencyState(int, int, int, int, TexturePixelFormat, int, int, int, float, ulong, ulong)

```csharp
public TextureMipResidencyState(int Width, int Height, int MipCount, int LayerCount, TexturePixelFormat Format, int ResidentTopMip, int TailTopMip, int DesiredTopMip, float Priority, ulong ResidentBytes, ulong FullChainBytes)
```

Current residency and priority snapshot of a tracked texture slot.

## Properties

```csharp
public int Width { get; init; }
public int Height { get; init; }
public int MipCount { get; init; }
public int LayerCount { get; init; }
public TexturePixelFormat Format { get; init; }
public int ResidentTopMip { get; init; }
public int TailTopMip { get; init; }
public int DesiredTopMip { get; init; }
public float Priority { get; init; }
public ulong ResidentBytes { get; init; }
public ulong FullChainBytes { get; init; }
```

## Operators

```csharp
public static bool operator !=(TextureMipResidencyState left, TextureMipResidencyState right)
public static bool operator ==(TextureMipResidencyState left, TextureMipResidencyState right)
```

## Related types

[`TexturePixelFormat`](/reference/smoke-graphics-abstractions/texturepixelformat/)
