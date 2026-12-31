---
title: "UITextStyle"
description: "Reusable dimensions in canvas units."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/UI/UIStyles.cs)

Reusable dimensions in canvas units. A null top inset centers the text vertically.

```csharp
public sealed record UITextStyle : IEquatable<UITextStyle>
```

## Constructors

### UITextStyle(float, float, UIHorizontalAlign, float, float?, UITextTone, bool, FontRole?, UIColorRgba?)

```csharp
public UITextStyle(float Height, float FontSize, UIHorizontalAlign Align = UIHorizontalAlign.Center, float HorizontalPadding = 0, float? TopInset = null, UITextTone Tone = UITextTone.Primary, bool Truncate = true, FontRole? Role = null, UIColorRgba? Color = null)
```

Reusable dimensions in canvas units. A null top inset centers the text vertically.

## Properties

```csharp
public float Height { get; init; }
public float FontSize { get; init; }
public UIHorizontalAlign Align { get; init; }
public float HorizontalPadding { get; init; }
public float? TopInset { get; init; }
public UITextTone Tone { get; init; }
public bool Truncate { get; init; }
public FontRole? Role { get; init; }
public UIColorRgba? Color { get; init; }
```

## Operators

```csharp
public static bool operator !=(UITextStyle? left, UITextStyle? right)
public static bool operator ==(UITextStyle? left, UITextStyle? right)
```

## Related types

[`FontRole`](/reference/smoke-graphics-abstractions/fontrole/), [`UIColorRgba`](/reference/smoke-graphics-abstractions/uicolorrgba/), [`UIHorizontalAlign`](/reference/smoke-ui/uihorizontalalign/), [`UITextTone`](/reference/smoke-ui/uitexttone/)
