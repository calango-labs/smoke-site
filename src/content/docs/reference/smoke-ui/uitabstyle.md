---
title: "UITabStyle"
description: "Public class in Smoke.UI."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/UI/UIScreen.Controls.cs)

```csharp
public sealed record UITabStyle : IEquatable<UITabStyle>
```

## Constructors

```csharp
public UITabStyle(float Height, float FontSize, float BorderThickness, float SelectedBorderThickness)
```

## Properties

```csharp
public float Height { get; init; }
public float FontSize { get; init; }
public float BorderThickness { get; init; }
public float SelectedBorderThickness { get; init; }
```

## Operators

```csharp
public static bool operator !=(UITabStyle? left, UITabStyle? right)
public static bool operator ==(UITabStyle? left, UITabStyle? right)
```
