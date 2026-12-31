---
title: "UIListView"
description: "Public class in Smoke.UI."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/UI/UIScreen.Widgets.cs)

```csharp
public sealed class UIListView : UIScrollView
```

## Constructors

```csharp
public UIListView(float rowHeight, Func<int, string> label)
```

## Properties

```csharp
public int SelectedIndex { get; set; }
```

## Methods

```csharp
protected override void DrawRow(UICanvas canvas, UIRect bounds, int index)
```

## Inherited members

- From [`UIScrollView`](/reference/smoke-ui/uiscrollview/): `ScrollBy`, `EnsureVisible`, `HitTest`, `Draw`, `RowHeight`, `Count`, `FirstVisible`, `VisibleCount`
- From [`UIWidget`](/reference/smoke-ui/uiwidget/): `Bounds`

## Related types

[`UICanvas`](/reference/smoke-ui/uicanvas/), [`UIRect`](/reference/smoke-ui/uirect/), [`UIScrollView`](/reference/smoke-ui/uiscrollview/), [`UIWidget`](/reference/smoke-ui/uiwidget/)
