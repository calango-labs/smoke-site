---
title: "UIDrawList"
description: "Pre-allocated, zero-allocation per-frame UI draw list collecting MSDF glyph quads and panel rectangles alongside a fixed scratch character buffer for dynamic tabular numbers."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/UITypography.cs)

Pre-allocated, zero-allocation per-frame UI draw list collecting MSDF glyph quads and panel rectangles alongside a fixed scratch character buffer for dynamic tabular numbers.

```csharp
public sealed class UIDrawList
```

## Constructors

```csharp
public UIDrawList(int maxGlyphs = 4096, int maxPanels = 512, int scratchCapacity = 256)
```

## Properties

```csharp
public int GlyphCapacity { get; }
public int PanelCapacity { get; }
public int GlyphCount { get; }
public int PanelCount { get; }
public ReadOnlySpan<UIGlyphQuad> Glyphs { get; }
public ReadOnlySpan<UIPanelQuad> Panels { get; }
```

## Methods

### ScaleSince(int, int, float)

```csharp
public void ScaleSince(int glyphStart, int panelStart, float scale)
```

Scales the glyphs and panels added after the given counts about the screen origin. Screens laid out at a virtual resolution call this once to map their quads to the real swapchain size.

Signatures without a description:

```csharp
public Span<char> GetScratchSpan()
public void Begin()
public bool TryAddPanel(in UIPanelQuad panel)
public bool TryAddGlyph(in UIGlyphQuad quad)
public float AddText(FontRole font, ReadOnlySpan<char> text, Vector2 origin, float fontSizePx, UIColorRgba color, MsdfFontMetricsTable metrics)
public int CopyGlyphsTo(Span<UIGlyphQuad> destination)
```

## Related types

[`FontRole`](/reference/smoke-graphics-abstractions/fontrole/), [`MsdfFontMetricsTable`](/reference/smoke-graphics-abstractions/msdffontmetricstable/), [`UIColorRgba`](/reference/smoke-graphics-abstractions/uicolorrgba/), [`UIGlyphQuad`](/reference/smoke-graphics-abstractions/uiglyphquad/), [`UIPanelQuad`](/reference/smoke-graphics-abstractions/uipanelquad/)
