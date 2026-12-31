---
title: "UIGlyphQuad"
description: "GPU-ready textured MSDF glyph quad emitted into pre-allocated draw lists."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/UITypography.cs)

GPU-ready textured MSDF glyph quad emitted into pre-allocated draw lists.

```csharp
public readonly struct UIGlyphQuad
```

## Constructors

```csharp
public UIGlyphQuad(Vector2 minPosition, Vector2 maxPosition, Vector2 minUv, Vector2 maxUv, UIColorRgba color, FontRole font, float pixelRange)
```

## Properties

```csharp
public Vector2 MinPosition { get; }
public Vector2 MaxPosition { get; }
public Vector2 MinUv { get; }
public Vector2 MaxUv { get; }
public UIColorRgba Color { get; }
public FontRole Font { get; }
public float PixelRange { get; }
```

## Related types

[`FontRole`](/reference/smoke-graphics-abstractions/fontrole/), [`UIColorRgba`](/reference/smoke-graphics-abstractions/uicolorrgba/)
