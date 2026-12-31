---
title: "UIScreen"
description: "Retained menu."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/UI/UIScreen.Controls.cs)

Retained menu. Call Layout before processing input and Draw on the same thread.

```csharp
public abstract class UIScreen
```

## Constructors

```csharp
protected UIScreen()
```

## Properties

```csharp
public int FocusedIndex { get; }
```

## Methods

### Grid(int, float, float, params ReadOnlySpan&lt;UIElement>)

```csharp
protected UIGroup Grid(int rowsPerColumn, float columnGap, float rowGap, params ReadOnlySpan<UIElement> children)
```

Fill equal-width columns from top to bottom, retaining the order of the supplied elements.

### DrawButton(UICanvas, UIButton)

```csharp
protected virtual void DrawButton(UICanvas canvas, UIButton button)
```

Override to draw a button using the same bounds and focus used for input.

### Layout(UIRect, MsdfFontAtlasSet?)

```csharp
public void Layout(UIRect viewport, MsdfFontAtlasSet? fonts = null)
```

Builds once, then recomputes geometry only after layout or viewport changes.

### MoveFocus(int)

```csharp
public void MoveFocus(int direction)
```

Move in declaration order, wrapping past either end and skipping disabled buttons.

### CancelPointer()

```csharp
public void CancelPointer()
```

Discard an unfinished press when the screen or window loses focus.

Signatures without a description:

```csharp
protected UIElement Spacer(float height)
protected UITab Tab(string text, UITabStyle style)
protected UIKeyHint KeyHint(UIKeyHintStyle style, int keyCapacity)
protected abstract UIElement Build()
protected UIButton Button(string text)
protected UILabel Heading(string text)
protected UILabel Label(string text)
protected UIElement Surface(UISurface surface, UIElement child)
protected UIPanel Panel(UIElement child)
protected UIGroup Row(params ReadOnlySpan<UIElement> children)
protected UIGroup Column(params ReadOnlySpan<UIElement> children)
public void ResetFocus()
public void Activate()
public int HitTest(Vector2 point)
public int HitTab(Vector2 point)
public bool ActivateAt(Vector2 point)
public void ActivateAtX(float x)
public bool Adjust(int direction)
public void PointerDown(Vector2 point)
public void PointerUp(Vector2 point)
public void ShowModal(UIScreen? modal)
public void PointerMove(Vector2 point)
public void Draw(UICanvas canvas)
public void Draw(UIDrawList list, MsdfFontAtlasSet fonts, UITheme? theme = null)
protected UIElement Stack(params ReadOnlySpan<UIElement> children)
protected UIElement Inset(UIElement child, float horizontal, float vertical = 0)
protected UIElement Spacer()
protected UIElement Widget(UIWidget widget, float height)
protected UIButton ValueSelector(string label, Action<int> step, int capacity = 32)
protected UIButton Toggle(string label, Action toggle, int capacity = 32)
protected UIButton Slider(string label, Func<float> value, float min, float max, float step, Action<float> changed)
```

## Related types

[`MsdfFontAtlasSet`](/reference/smoke-graphics-abstractions/msdffontatlasset/), [`UIDrawList`](/reference/smoke-graphics-abstractions/uidrawlist/), [`UIButton`](/reference/smoke-ui/uibutton/), [`UICanvas`](/reference/smoke-ui/uicanvas/), [`UIElement`](/reference/smoke-ui/uielement/), [`UIGroup`](/reference/smoke-ui/uigroup/), [`UIKeyHint`](/reference/smoke-ui/uikeyhint/), [`UIKeyHintStyle`](/reference/smoke-ui/uikeyhintstyle/), [`UILabel`](/reference/smoke-ui/uilabel/), [`UIPanel`](/reference/smoke-ui/uipanel/), [`UIRect`](/reference/smoke-ui/uirect/), [`UISurface`](/reference/smoke-ui/uisurface/), [`UITab`](/reference/smoke-ui/uitab/), [`UITabStyle`](/reference/smoke-ui/uitabstyle/), [`UITheme`](/reference/smoke-ui/uitheme/), [`UIWidget`](/reference/smoke-ui/uiwidget/)
