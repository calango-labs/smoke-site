---
title: "UIKeyHintStyle"
description: "Public class in Smoke.UI."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/UI/UIScreen.Controls.cs)

```csharp
public sealed record UIKeyHintStyle : IEquatable<UIKeyHintStyle>
```

## Constructors

```csharp
public UIKeyHintStyle(float Height, float HorizontalPadding, float VerticalPadding, float MinimumKeyWidth, float KeyPadding, float Gap, float KeyFontSize, float DescriptionFontSize, float DescriptionTop, UIColorRgba KeyColor, byte BorderAlpha)
```

## Properties

```csharp
public float Height { get; init; }
public float HorizontalPadding { get; init; }
public float VerticalPadding { get; init; }
public float MinimumKeyWidth { get; init; }
public float KeyPadding { get; init; }
public float Gap { get; init; }
public float KeyFontSize { get; init; }
public float DescriptionFontSize { get; init; }
public float DescriptionTop { get; init; }
public UIColorRgba KeyColor { get; init; }
public byte BorderAlpha { get; init; }
```

## Operators

```csharp
public static bool operator !=(UIKeyHintStyle? left, UIKeyHintStyle? right)
public static bool operator ==(UIKeyHintStyle? left, UIKeyHintStyle? right)
```

## Related types

[`UIColorRgba`](/reference/smoke-graphics-abstractions/uicolorrgba/)
