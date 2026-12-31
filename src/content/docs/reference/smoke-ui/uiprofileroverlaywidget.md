---
title: "UIProfilerOverlayWidget"
description: "Reusable, zero-allocation live engine profiler overlay displaying CPU FPS/ms, draw calls/triangles, GPU pass timings, and retained VRAM/managed heap usage."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/UI/UIProfilerOverlayWidget.cs)

Reusable, zero-allocation live engine profiler overlay displaying CPU FPS/ms, draw calls/triangles, GPU pass timings, and retained VRAM/managed heap usage.

```csharp
public sealed class UIProfilerOverlayWidget : IHudWidget
```

## Constructors

```csharp
public UIProfilerOverlayWidget(FpsMetricsSubsystem metrics, IViewportRendererDiagnostics? rendererDiagnostics = null)
```

## Properties

### VisibleInOverlays

```csharp
public bool VisibleInOverlays { get; }
```

When true, this widget stays visible even when a full-screen overlay or station menu is active.

Signatures without a description:

```csharp
public int Order { get; }
public bool Enabled { get; set; }
```

## Methods

```csharp
public void Draw(ref UICanvas canvas, GameContext context, float width, float height)
public void Draw(ref UICanvas canvas, float width, float height)
```

## Related types

[`IViewportRendererDiagnostics`](/reference/smoke-graphics-abstractions/iviewportrendererdiagnostics/), [`FpsMetricsSubsystem`](/reference/smoke-hosting/fpsmetricssubsystem/), [`GameContext`](/reference/smoke-hosting/gamecontext/), [`IHudWidget`](/reference/smoke-ui/ihudwidget/), [`UICanvas`](/reference/smoke-ui/uicanvas/)
