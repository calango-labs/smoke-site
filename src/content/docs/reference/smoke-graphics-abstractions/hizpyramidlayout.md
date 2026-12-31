---
title: "HiZPyramidLayout"
description: "Helpers for sizing a hierarchical max-Z (Hi-Z) mip chain covering any active viewport extent."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/GpuIndirectContracts.cs)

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
