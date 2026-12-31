---
title: "UIElement"
description: "Public struct in Smoke.UI."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/UI/UIScreen.Layout.cs)

```csharp
public readonly struct UIElement
```

## Properties

```csharp
public UIRect Bounds { get; }
```

## Methods

### Percent(float)

```csharp
public UIElement Percent(float fraction)
```

Width as a fraction of the parent content width, in the range 0 to 1.

Signatures without a description:

```csharp
public UIElement Width(float width)
public UIElement Height(float value)
public UIElement Grow(float weight = 1)
public UIElement Fit()
public UIElement MinWidth(float width)
public UIElement MaxWidth(float width)
public UIElement Align(UIAlign align)
```

## Related types

[`UIAlign`](/reference/smoke-ui/uialign/), [`UIRect`](/reference/smoke-ui/uirect/)
