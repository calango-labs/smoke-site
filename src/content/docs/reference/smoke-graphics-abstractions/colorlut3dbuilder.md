---
title: "ColorLut3DBuilder"
description: "Zero-allocation CPU generator for 32×32×32 RGBA8 3D color-grading lookup tables derived from ColorGrade."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/AutoExposureAndLut.cs)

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
