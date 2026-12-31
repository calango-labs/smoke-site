---
title: "UIPanelStyle"
description: "Public class in Smoke.UI."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/UI/UIStyles.cs)

```csharp
public sealed record UIPanelStyle : IEquatable<UIPanelStyle>
```

## Constructors

```csharp
public UIPanelStyle(float Width, float HorizontalPadding = 0, float VerticalPadding = 0, byte? BackgroundAlpha = null)
```

## Properties

```csharp
public float Width { get; init; }
public float HorizontalPadding { get; init; }
public float VerticalPadding { get; init; }
public byte? BackgroundAlpha { get; init; }
```

## Operators

```csharp
public static bool operator !=(UIPanelStyle? left, UIPanelStyle? right)
public static bool operator ==(UIPanelStyle? left, UIPanelStyle? right)
```
