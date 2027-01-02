---
title: "UIProfilerOverlayWidget"
description: "Reusable, zero-allocation live engine profiler overlay displaying CPU FPS/ms, draw calls/triangles, GPU pass timings, and retained VRAM/managed heap usage."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/UI/UIProfilerOverlayWidget.cs)

Reusable, zero-allocation live engine profiler overlay displaying CPU FPS/ms, draw calls/triangles, GPU pass timings, and retained VRAM/managed heap usage.

```csharp
public sealed class UIProfilerOverlayWidget : IHudWidget
```

## Constructors

```csharp
public UIProfilerOverlayWidget(FpsMetricsSubsystem metrics, IViewportRendererDiagnostics? rendererDiagnostics = null)
```

## Properties

### Order

```csharp
public int Order { get; }
```

Lower values draw first. Ties keep registration order. Read once, before the first draw.

The renderer draws the text of all widgets above all their boxes, so a box cannot cover the text of another widget.

Signatures without a description:

```csharp
public bool Enabled { get; set; }
```

## Methods

### Draw(ref UICanvas, GameContext, float, float)

```csharp
public void Draw(ref UICanvas canvas, GameContext context, float width, float height)
```

Draws the widget. Called once per rendered frame on the renderer thread, also while the simulation is paused.

- `canvas`: The shared canvas, in the virtual coordinates of [`UIVirtualSpace`](/reference/smoke-ui/uivirtualspace/). They are scaled to the framebuffer after all widgets draw.
- `context`: The host context.
- `width`: The virtual width, which follows the aspect ratio of the framebuffer.
- `height`: The virtual height, always [`UIVirtualSpace.VirtualHeight`](/reference/smoke-ui/uivirtualspace/).

Signatures without a description:

```csharp
public void Draw(ref UICanvas canvas, float width, float height)
```

## Related types

[`IViewportRendererDiagnostics`](/reference/smoke-graphics-abstractions/iviewportrendererdiagnostics/), [`FpsMetricsSubsystem`](/reference/smoke-hosting/fpsmetricssubsystem/), [`GameContext`](/reference/smoke-hosting/gamecontext/), [`IHudWidget`](/reference/smoke-ui/ihudwidget/), [`UICanvas`](/reference/smoke-ui/uicanvas/)
