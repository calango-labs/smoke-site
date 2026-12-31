---
title: "UIPanel"
description: "Public struct in Smoke.UI."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/UI/UIScreen.cs)

```csharp
public readonly struct UIPanel
```

## Methods

```csharp
public UIPanel Style(UIPanelStyle style)
public UIElement Height(float height)
public UIElement Grow(float weight = 1)
public UIElement Percent(float fraction)
public UIPanel Border(float thickness)
public UIPanel Width(float value)
public UIPanel Padding(float value)
public UIPanel Anchor(UIAnchor anchor)
```

## Operators

```csharp
public static implicit operator UIElement(UIPanel panel)
```

## Related types

[`UIAnchor`](/reference/smoke-ui/uianchor/), [`UIElement`](/reference/smoke-ui/uielement/), [`UIPanelStyle`](/reference/smoke-ui/uipanelstyle/)
