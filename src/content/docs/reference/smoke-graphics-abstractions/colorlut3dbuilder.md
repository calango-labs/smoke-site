---
title: "ColorLut3DBuilder"
description: "Zero-allocation CPU generator for 32×32×32 RGBA8 3D color-grading lookup tables derived from ColorGrade."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/AutoExposureAndLut.cs)

Zero-allocation CPU generator for 32×32×32 RGBA8 3D color-grading lookup tables derived from [`ColorGrade`](/reference/smoke-graphics-abstractions/colorgrade/).

```csharp
public static class ColorLut3DBuilder
```

## Fields

```csharp
public const int LutSize = 32
public const int ByteLength = 131072
```

## Methods

```csharp
public static void FillFromColorGrade(in ColorGrade grade, Span<byte> rgba8)
```

## Related types

[`ColorGrade`](/reference/smoke-graphics-abstractions/colorgrade/)
