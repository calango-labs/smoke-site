---
title: "TextureTriangleRasterizer"
description: "Fills RGB channels of an RGBA8 image at covered pixel centers."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/TextureTriangleRasterizer.cs)

Fills RGB channels of an RGBA8 image at covered pixel centers.

```csharp
public static class TextureTriangleRasterizer
```

## Methods

```csharp
public static void Fill(Span<byte> pixels, int width, int height, Vector2 a, Vector2 b, Vector2 c, UIColorRgba color, float padding)
```

## Related types

[`UIColorRgba`](/reference/smoke-graphics-abstractions/uicolorrgba/)
