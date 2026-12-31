---
title: "UIButton"
description: "Public struct in Smoke.UI."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/UI/UIScreen.Widgets.cs)

```csharp
public readonly struct UIButton
```

## Properties

```csharp
public UIRect Bounds { get; }
public string Text { get; }
public bool IsEnabled { get; }
public bool IsFocused { get; }
```

## Methods

```csharp
public UIButton Style(UIButtonStyle style)
public void SetText(string text)
public void Focus()
public UIButton Width(float width)
public UIButton WithValue(int capacity)
public void SetValue(ReadOnlySpan<char> value, FontRole role = FontRole.FieldReportBody)
public UIButton Height(float height)
public UIButton OnActivate(Action action)
public UIButton Enabled(bool enabled)
public UIButton Tooltip(string text)
public UIButton DefaultFocus()
public UIButton OnAdjust(Action<int> onStep)
```

## Operators

```csharp
public static implicit operator UIElement(UIButton button)
```

## Related types

[`FontRole`](/reference/smoke-graphics-abstractions/fontrole/), [`UIButtonStyle`](/reference/smoke-ui/uibuttonstyle/), [`UIElement`](/reference/smoke-ui/uielement/), [`UIRect`](/reference/smoke-ui/uirect/)
