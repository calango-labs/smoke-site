---
title: "RuntimeOverlayCanvas"
description: "Zero-allocation reusable 2D overlay builder backed by pre-allocated ViewportOverlayRectangle storage and a scratch character buffer for runtime HUD and prompt rendering."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Runtime`](/reference/smoke-runtime/), assembly `Smoke.Runtime`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Runtime/RuntimeOverlayCanvas.cs)

Zero-allocation reusable 2D overlay builder backed by pre-allocated [`ViewportOverlayRectangle`](/reference/smoke-graphics-abstractions/viewportoverlayrectangle/) storage and a scratch character buffer for runtime HUD and prompt rendering.

```csharp
public sealed class RuntimeOverlayCanvas
```

## Constructors

```csharp
public RuntimeOverlayCanvas(int initialCapacity = 4096, int scratchCapacity = 256)
```

## Fields

```csharp
public const int GlyphWidth = 5
public const int GlyphHeight = 7
public const int GlyphAdvance = 6
```

## Properties

```csharp
public uint Width { get; }
public uint Height { get; }
public int Count { get; }
public bool IsDirty { get; }
public ReadOnlySpan<ViewportOverlayRectangle> Rectangles { get; }
public ReadOnlyMemory<ViewportOverlayRectangle> Memory { get; }
public ReadOnlySpan<char> ScratchText { get; }
```

## Methods

```csharp
public void ClearScratch()
public void AppendScratch(ReadOnlySpan<char> text)
public void AppendScratch(char value)
public void AppendScratch(int value)
public void AppendScratch(float value, ReadOnlySpan<char> format = default)
public void Begin(uint width, uint height)
public void Invalidate()
public bool NeedsRebuild(uint width, uint height, ulong stateSignature)
public void MarkSubmitted(ulong stateSignature)
public bool Submit(IViewportRenderer renderer, ulong stateSignature = 0)
public void ClearOverlay(IViewportRenderer renderer)
public void AddRectangle(float x, float y, float width, float height, Vector4 color)
public void AddRectangle(Vector4 bounds, Vector4 color)
public void AddPanel(float x, float y, float width, float height, Vector4 background, Vector4 accentColor, float accentThickness = 2, Vector4? borderColor = null, float borderThickness = 1, bool accentOnLeft = false)
public void AddProgressBar(float x, float y, float width, float height, float fraction, Vector4 backgroundColor, Vector4 fillColor, Vector4? highlightColor = null, Vector4? borderColor = null, float borderThickness = 1)
public void AddCrosshair(float centerX, float centerY, float armLength, float gap, float thickness, Vector4 color, Vector4? outlineColor = null, float centerDotSize = 0)
public static Vector2 MeasureText(ReadOnlySpan<char> text, float pixelSize)
public void AddText(ReadOnlySpan<char> text, float x, float y, float pixelSize, Vector4 color, RuntimeTextAlign align = RuntimeTextAlign.Left)
public void AddTextWithShadow(ReadOnlySpan<char> text, float x, float y, float pixelSize, Vector4 color, Vector4 shadowColor, RuntimeTextAlign align = RuntimeTextAlign.Left, float shadowOffset = 1)
```

## Related types

[`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/), [`ViewportOverlayRectangle`](/reference/smoke-graphics-abstractions/viewportoverlayrectangle/), [`RuntimeTextAlign`](/reference/smoke-runtime/runtimetextalign/)
