---
title: "UIProgressBar"
description: "Public class in Smoke.UI."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/UI/UIScreen.Widgets.cs)

```csharp
public sealed class UIProgressBar : UIWidget
```

## Constructors

```csharp
public UIProgressBar()
```

## Properties

```csharp
public float Fraction { get; set; }
public UIColorRgba? Fill { get; set; }
public UIColorRgba? Track { get; set; }
public UIColorRgba? Border { get; set; }
public bool Borderless { get; set; }
```

## Methods

```csharp
public override void Draw(UICanvas canvas, UIRect bounds)
```

## Inherited members

- From [`UIWidget`](/reference/smoke-ui/uiwidget/): `Bounds`

## Related types

[`UIColorRgba`](/reference/smoke-graphics-abstractions/uicolorrgba/), [`UICanvas`](/reference/smoke-ui/uicanvas/), [`UIRect`](/reference/smoke-ui/uirect/), [`UIWidget`](/reference/smoke-ui/uiwidget/)
