---
title: "HiZPyramidLayout"
description: "Helpers for sizing a hierarchical max-Z (Hi-Z) mip chain covering any active viewport extent."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/GpuIndirectContracts.cs)

Helpers for sizing a hierarchical max-Z (Hi-Z) mip chain covering any active viewport extent.

```csharp
public static class HiZPyramidLayout
```

## Fields

```csharp
public const int MaxMips = 12
```

## Methods

```csharp
public static void ComputeBaseDimensions(uint renderWidth, uint renderHeight, out uint baseWidth, out uint baseHeight, out int mipCount)
public static void GetMipDimensions(uint baseWidth, uint baseHeight, int mipLevel, out uint mipWidth, out uint mipHeight)
```
