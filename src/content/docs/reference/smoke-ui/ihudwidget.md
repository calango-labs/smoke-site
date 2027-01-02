---
title: "IHudWidget"
description: "A HUD overlay or menu drawn each frame onto UICanvas."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/UI/IHudWidget.cs)

A HUD overlay or menu drawn each frame onto [`UICanvas`](/reference/smoke-ui/uicanvas/). Register it with [`HudWidgetHostBuilderExtensions.AddHudWidget`](/reference/smoke-ui/hudwidgethostbuilderextensions/).

```csharp
public interface IHudWidget
```

## Properties

### Order

```csharp
int Order { get; }
```

Lower values draw first. Ties keep registration order. Read once, before the first draw.

The renderer draws the text of all widgets above all their boxes, so a box cannot cover the text of another widget.

## Methods

### Initialize(GameServiceRegistry)

```csharp
void Initialize(GameServiceRegistry services)
```

Resolves services. Called once on the renderer thread, after loading and before the first draw.

### Draw(ref UICanvas, GameContext, float, float)

```csharp
void Draw(ref UICanvas canvas, GameContext context, float width, float height)
```

Draws the widget. Called once per rendered frame on the renderer thread, also while the simulation is paused.

- `canvas`: The shared canvas, in the virtual coordinates of [`UIVirtualSpace`](/reference/smoke-ui/uivirtualspace/). They are scaled to the framebuffer after all widgets draw.
- `context`: The host context.
- `width`: The virtual width, which follows the aspect ratio of the framebuffer.
- `height`: The virtual height, always [`UIVirtualSpace.VirtualHeight`](/reference/smoke-ui/uivirtualspace/).

## Related types

[`GameContext`](/reference/smoke-hosting/gamecontext/), [`GameServiceRegistry`](/reference/smoke-hosting/gameserviceregistry/), [`UICanvas`](/reference/smoke-ui/uicanvas/)
