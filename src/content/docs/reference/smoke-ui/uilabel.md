---
title: "UILabel"
description: "Public struct in Smoke.UI."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/UI/UIScreen.cs)

```csharp
public readonly struct UILabel
```

## Properties

```csharp
public UIRect Bounds { get; }
```

## Methods

```csharp
public UIElement Fit()
public void Tint(UIColorRgba color)
public UILabel Style(UITextStyle style)
public void SetText(string text)
public UILabel Buffer(int capacity)
public void SetText(ReadOnlySpan<char> text)
```

## Operators

```csharp
public static implicit operator UIElement(UILabel label)
```

## Related types

[`UIColorRgba`](/reference/smoke-graphics-abstractions/uicolorrgba/), [`UIElement`](/reference/smoke-ui/uielement/), [`UIRect`](/reference/smoke-ui/uirect/), [`UITextStyle`](/reference/smoke-ui/uitextstyle/)
