---
title: "UIGridPalette"
description: "Reusable visual palette for spatial grid inventories and container transfer screens, derived from UITheme."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/UI/UIGridPalette.cs)

Reusable visual palette for spatial grid inventories and container transfer screens, derived from [`UITheme`](/reference/smoke-ui/uitheme/).

```csharp
public readonly struct UIGridPalette : IEquatable<UIGridPalette>
```

## Constructors

### UIGridPalette(UIColorRgba, UIColorRgba, UIColorRgba, UIColorRgba, UIColorRgba, UIColorRgba, UIColorRgba, UIColorRgba, UIColorRgba, UIColorRgba, UIColorRgba, UIColorRgba, UIColorRgba, UIColorRgba, UIColorRgba)

```csharp
public UIGridPalette(UIColorRgba Paper, UIColorRgba PaperDim, UIColorRgba PaperFaint, UIColorRgba Amber, UIColorRgba Olive, UIColorRgba Rule, UIColorRgba CellFill, UIColorRgba ItemFill, UIColorRgba SelectedFill, UIColorRgba HoverFill, UIColorRgba CellBorder, UIColorRgba SpriteWhite, UIColorRgba DropValidFill, UIColorRgba DropInvalidFill, UIColorRgba DropInvalidBorder)
```

Reusable visual palette for spatial grid inventories and container transfer screens, derived from [`UITheme`](/reference/smoke-ui/uitheme/).

## Properties

```csharp
public UIColorRgba Paper { get; init; }
public UIColorRgba PaperDim { get; init; }
public UIColorRgba PaperFaint { get; init; }
public UIColorRgba Amber { get; init; }
public UIColorRgba Olive { get; init; }
public UIColorRgba Rule { get; init; }
public UIColorRgba CellFill { get; init; }
public UIColorRgba ItemFill { get; init; }
public UIColorRgba SelectedFill { get; init; }
public UIColorRgba HoverFill { get; init; }
public UIColorRgba CellBorder { get; init; }
public UIColorRgba SpriteWhite { get; init; }
public UIColorRgba DropValidFill { get; init; }
public UIColorRgba DropInvalidFill { get; init; }
public UIColorRgba DropInvalidBorder { get; init; }
```

## Methods

### DrawConditionBar(UIDrawList, float, float, float, float, bool, UITheme)

```csharp
public static void DrawConditionBar(UIDrawList ui, float x, float y, float w, float ratio, bool highlight, UITheme theme)
```

Draws a compact horizontal condition/durability bar inside an inventory cell or card.

Signatures without a description:

```csharp
public static UIGridPalette FromTheme(UITheme theme)
```

## Operators

```csharp
public static bool operator !=(UIGridPalette left, UIGridPalette right)
public static bool operator ==(UIGridPalette left, UIGridPalette right)
```

## Related types

[`UIColorRgba`](/reference/smoke-graphics-abstractions/uicolorrgba/), [`UIDrawList`](/reference/smoke-graphics-abstractions/uidrawlist/), [`UITheme`](/reference/smoke-ui/uitheme/)
