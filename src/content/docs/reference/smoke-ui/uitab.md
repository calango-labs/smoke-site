---
title: "UITab"
description: "A tab is selected independently of keyboard focus in the page content."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/UI/UIScreen.Controls.cs)

A tab is selected independently of keyboard focus in the page content.

```csharp
public readonly struct UITab
```

## Properties

```csharp
public UIRect Bounds { get; }
```

## Methods

```csharp
public void SetText(string text)
public UITab OnActivate(Action action)
public void Select(bool selected)
```

## Operators

```csharp
public static implicit operator UIElement(UITab tab)
```

## Related types

[`UIElement`](/reference/smoke-ui/uielement/), [`UIRect`](/reference/smoke-ui/uirect/)
