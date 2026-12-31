---
title: "IHudWidget"
description: "Open extension point for contributing custom HUD overlays/widgets rendered onto UICanvas without modifying the host HUD renderer or frame data structs."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/UI/IHudWidget.cs)

Open extension point for contributing custom HUD overlays/widgets rendered onto [`UICanvas`](/reference/smoke-ui/uicanvas/) without modifying the host HUD renderer or frame data structs. Draws are issued in normalized virtual coordinates ([`UIVirtualSpace.VirtualHeight`](/reference/smoke-ui/uivirtualspace/)) prior to final swapchain scaling.

```csharp
public interface IHudWidget
```

## Properties

### VisibleInOverlays

```csharp
bool VisibleInOverlays { get; }
```

When true, this widget stays visible even when a full-screen overlay or station menu is active.

Signatures without a description:

```csharp
int Order { get; }
```

## Methods

### Initialize(GameServiceRegistry)

```csharp
void Initialize(GameServiceRegistry services)
```

Called by the HUD owner after registration freezes and before the first draw.

Signatures without a description:

```csharp
void Draw(ref UICanvas canvas, GameContext context, float width, float height)
```

## Related types

[`GameContext`](/reference/smoke-hosting/gamecontext/), [`GameServiceRegistry`](/reference/smoke-hosting/gameserviceregistry/), [`UICanvas`](/reference/smoke-ui/uicanvas/)
