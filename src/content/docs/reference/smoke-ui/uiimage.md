---
title: "UIImage"
description: "Public class in Smoke.UI."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/UI/UIScreen.Widgets.cs)

```csharp
public sealed class UIImage : UIWidget
```

## Constructors

```csharp
public UIImage()
```

## Properties

```csharp
public Vector4 Uv { get; set; }
public UIColorRgba Tint { get; set; }
public float AspectRatio { get; set; }
public bool Rotated { get; set; }
public float Padding { get; set; }
```

## Methods

```csharp
public override void Draw(UICanvas canvas, UIRect bounds)
```

## Inherited members

- From [`UIWidget`](/reference/smoke-ui/uiwidget/): `Bounds`

## Related types

[`UIColorRgba`](/reference/smoke-graphics-abstractions/uicolorrgba/), [`UICanvas`](/reference/smoke-ui/uicanvas/), [`UIRect`](/reference/smoke-ui/uirect/), [`UIWidget`](/reference/smoke-ui/uiwidget/)
