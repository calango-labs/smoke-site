---
title: "FpsOverlayWidget"
description: "Reusable top-right FPS and frame-time HUD widget backed by FpsMetricsSubsystem."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/UI/FpsOverlayWidget.cs)

Reusable top-right FPS and frame-time HUD widget backed by [`FpsMetricsSubsystem`](/reference/smoke-hosting/fpsmetricssubsystem/). Remains visible over active overlays and draws without managed allocations.

```csharp
public sealed class FpsOverlayWidget : IHudWidget
```

## Constructors

```csharp
public FpsOverlayWidget(FpsMetricsSubsystem metrics)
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
```

## Related types

[`FpsMetricsSubsystem`](/reference/smoke-hosting/fpsmetricssubsystem/), [`GameContext`](/reference/smoke-hosting/gamecontext/), [`IHudWidget`](/reference/smoke-ui/ihudwidget/), [`UICanvas`](/reference/smoke-ui/uicanvas/)
