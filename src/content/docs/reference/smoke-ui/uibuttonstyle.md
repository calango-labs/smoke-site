---
title: "UIButtonStyle"
description: "Public class in Smoke.UI."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/UI/UIStyles.cs)

```csharp
public sealed record UIButtonStyle : IEquatable<UIButtonStyle>
```

## Constructors

```csharp
public UIButtonStyle(UITextStyle Label, float FocusAccentWidth = 0, bool HighlightBorder = true)
```

## Properties

```csharp
public UITextStyle Label { get; init; }
public float FocusAccentWidth { get; init; }
public bool HighlightBorder { get; init; }
```

## Operators

```csharp
public static bool operator !=(UIButtonStyle? left, UIButtonStyle? right)
public static bool operator ==(UIButtonStyle? left, UIButtonStyle? right)
```

## Related types

[`UITextStyle`](/reference/smoke-ui/uitextstyle/)
