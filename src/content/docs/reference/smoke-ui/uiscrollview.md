---
title: "UIScrollView"
description: "Scroll in complete rows."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/UI/UIScreen.Widgets.cs)

Scroll in complete rows. Only fully visible rows are submitted to the draw list.

```csharp
public abstract class UIScrollView : UIWidget
```

## Constructors

### UIScrollView(float)

```csharp
protected UIScrollView(float rowHeight)
```

Scroll in complete rows. Only fully visible rows are submitted to the draw list.

## Properties

```csharp
public float RowHeight { get; }
public int Count { get; set; }
public int FirstVisible { get; }
public int VisibleCount { get; }
```

## Methods

```csharp
public void ScrollBy(int rows)
public void EnsureVisible(int index)
public int HitTest(Vector2 point)
public override void Draw(UICanvas canvas, UIRect bounds)
protected abstract void DrawRow(UICanvas canvas, UIRect bounds, int index)
```

## Inherited members

- From [`UIWidget`](/reference/smoke-ui/uiwidget/): `Bounds`

## Related types

[`UICanvas`](/reference/smoke-ui/uicanvas/), [`UIRect`](/reference/smoke-ui/uirect/), [`UIWidget`](/reference/smoke-ui/uiwidget/)
