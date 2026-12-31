---
title: "UITextBox"
description: "Public class in Smoke.UI."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/UI/UIScreen.Widgets.cs)

```csharp
public sealed class UITextBox : UIWidget
```

## Constructors

```csharp
public UITextBox(int capacity = 256)
```

## Properties

```csharp
public UITextInputBuffer Buffer { get; }
public bool Editing { get; set; }
```

## Methods

```csharp
public override void Draw(UICanvas canvas, UIRect bounds)
```

## Inherited members

- From [`UIWidget`](/reference/smoke-ui/uiwidget/): `Bounds`

## Related types

[`UICanvas`](/reference/smoke-ui/uicanvas/), [`UIRect`](/reference/smoke-ui/uirect/), [`UITextInputBuffer`](/reference/smoke-ui/uitextinputbuffer/), [`UIWidget`](/reference/smoke-ui/uiwidget/)
