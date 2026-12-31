---
title: "ViewportRenderScale"
description: "Picks a render scale (IRenderSettings.RenderScale) for an output size."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ViewportRenderScale.cs)

Picks a render scale ([`IRenderSettings.RenderScale`](/reference/smoke-graphics-abstractions/irendersettings/)) for an output size. A high-density display has several times the pixels of the logical window: a 1280 x 720 window on a 2x Retina panel is 2560 x 1440, four times the shading work for the same view. The scene is the part whose cost follows the pixel count, so it renders within a pixel budget and is upsampled; overlays and UI keep the output size.

```csharp
public static class ViewportRenderScale
```

## Fields

### DefaultPixelBudget

```csharp
public const long DefaultPixelBudget = 2073600
```

1920 x 1080: the default budget, where the scene shades at full HD and smaller outputs render 1:1.

## Methods

### ForPixelBudget(uint, uint, long)

```csharp
public static float ForPixelBudget(uint width, uint height, long pixelBudget = 2073600)
```

The scale at which an output of `width` x `height` renders at most `pixelBudget` pixels.
