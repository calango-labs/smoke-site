---
title: "UICanvas"
description: "Allocation-free immediate-mode UI drawing facade over UIDrawList, MsdfFontAtlasSet, and UITheme."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/UI/UICanvas.Strokes.cs)

Allocation-free immediate-mode UI drawing facade over [`UIDrawList`](/reference/smoke-graphics-abstractions/uidrawlist/), [`MsdfFontAtlasSet`](/reference/smoke-graphics-abstractions/msdffontatlasset/), and [`UITheme`](/reference/smoke-ui/uitheme/).

```csharp
public readonly ref struct UICanvas
```

## Constructors

```csharp
public UICanvas(UIDrawList ui, MsdfFontAtlasSet fonts, UITheme? theme = null)
```

## Properties

```csharp
public UIDrawList DrawList { get; }
public MsdfFontAtlasSet Fonts { get; }
public UITheme Theme { get; }
```

## Methods

### DrawTitledPanel(UIRect, ReadOnlySpan&lt;char>, out UIRect, bool, float, float, float, byte?, float?)

```csharp
public void DrawTitledPanel(UIRect rect, ReadOnlySpan<char> title, out UIRect contentArea, bool drawHeaderBar = true, float headerHeight = 44, float headerFontSize = 18, float paddingX = 20, byte? backgroundAlpha = null, float? borderThickness = null)
```

Draws a framed panel with a title header and returns the remaining inner content bounds.

### DrawSelectableRow(UIRect, ReadOnlySpan&lt;char>, bool, ReadOnlySpan&lt;char>, FontRole, float, bool, bool, bool, float)

```csharp
public void DrawSelectableRow(UIRect rect, ReadOnlySpan<char> label, bool isSelected, ReadOnlySpan<char> rightValue = default, FontRole rightRole = FontRole.FieldReportBody, float fontSize = 16, bool showLeftAccentBar = true, bool highlightSelectedBorder = false, bool accentLabelWhenSelected = false, float horizontalPadding = 16)
```

Draws a standard selectable list row with optional left accent bar and right-aligned value.

### DrawProgressBar(UIRect, float, UIColorRgba?, UIColorRgba?, UIColorRgba?)

```csharp
public void DrawProgressBar(UIRect rect, float fillRatio, UIColorRgba? fillColor = null, UIColorRgba? trackColor = null, UIColorRgba? borderColor = null)
```

Draws a horizontal progress bar clamped to \[0, 1\].

### DrawLine(Vector2, Vector2, UIColorRgba, float, UIRect?)

```csharp
public void DrawLine(Vector2 from, Vector2 to, UIColorRgba color, float thickness = 1, UIRect? clip = null)
```

Draws a straight stroke with flat ends.

- `clip`: Keeps the stroke inside this rectangle, for example a minimap.

### DrawPolyline(ReadOnlySpan&lt;Vector2>, UIColorRgba, float, bool, UIRect?)

```csharp
public void DrawPolyline(ReadOnlySpan<Vector2> points, UIColorRgba color, float thickness = 1, bool closed = false, UIRect? clip = null)
```

Draws connected segments. Repeated and non-finite points are skipped. `closed` also joins the last point to the first.

### DrawArc(Vector2, float, float, float, UIColorRgba, float, UIRect?)

```csharp
public void DrawArc(Vector2 center, float radius, float startRadians, float sweepRadians, UIColorRgba color, float thickness = 1, UIRect? clip = null)
```

Draws a circular arc stroke centred on `radius`. Angles are in radians from +X and grow clockwise on screen; the sweep is limited to one turn. A wide stroke makes a ring gauge.

### DrawHorizontalRule(float, float, float, UIColorRgba, float)

```csharp
public void DrawHorizontalRule(float x, float y, float width, UIColorRgba color, float thickness = 1)
```

Draws a solid horizontal divider rule.

### DrawPillButton(UIRect, ReadOnlySpan&lt;char>, UIColorRgba, UIColorRgba, UIColorRgba, float, float, FontRole)

```csharp
public void DrawPillButton(UIRect rect, ReadOnlySpan<char> label, UIColorRgba fill, UIColorRgba border, UIColorRgba textColor, float borderThickness = 1, float fontSize = 12, FontRole role = FontRole.TypewriterHeader)
```

Draws a bordered pill/chip button with horizontally and vertically centered text.

Signatures without a description:

```csharp
public Span<char> GetScratchSpan()
public float MeasureText(FontRole role, ReadOnlySpan<char> text, float fontSize)
public ReadOnlySpan<char> TruncateToFit(FontRole role, ReadOnlySpan<char> text, float maxWidth, float fontSize, Span<char> scratch)
public void DrawBox(UIRect rect, UIColorRgba fill, UIColorRgba border, float borderThickness = 1)
public void DrawPanel(UIRect rect, byte? backgroundAlpha = null, float? borderThickness = null)
public void DrawText(FontRole role, ReadOnlySpan<char> text, Vector2 position, float fontSize, UIColorRgba color)
public void DrawTextAligned(FontRole role, ReadOnlySpan<char> text, UIRect bounds, float fontSize, UIColorRgba color, UIHorizontalAlign align = UIHorizontalAlign.Left, bool verticalCenter = true)
```

## Related types

[`FontRole`](/reference/smoke-graphics-abstractions/fontrole/), [`MsdfFontAtlasSet`](/reference/smoke-graphics-abstractions/msdffontatlasset/), [`UIColorRgba`](/reference/smoke-graphics-abstractions/uicolorrgba/), [`UIDrawList`](/reference/smoke-graphics-abstractions/uidrawlist/), [`UIHorizontalAlign`](/reference/smoke-ui/uihorizontalalign/), [`UIRect`](/reference/smoke-ui/uirect/), [`UITheme`](/reference/smoke-ui/uitheme/)
