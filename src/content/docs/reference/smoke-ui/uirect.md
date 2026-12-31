---
title: "UIRect"
description: "Axis-aligned 2D rectangle in virtual HUD pixels shared by layout, drawing, and hit-testing."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/UI/UIRect.cs)

Axis-aligned 2D rectangle in virtual HUD pixels shared by layout, drawing, and hit-testing.

```csharp
public readonly struct UIRect : IEquatable<UIRect>
```

## Constructors

### UIRect(float, float, float, float)

```csharp
public UIRect(float X, float Y, float Width, float Height)
```

Axis-aligned 2D rectangle in virtual HUD pixels shared by layout, drawing, and hit-testing.

## Properties

```csharp
public float X { get; init; }
public float Y { get; init; }
public float Width { get; init; }
public float Height { get; init; }
public float Left { get; }
public float Top { get; }
public float Right { get; }
public float Bottom { get; }
public Vector2 Min { get; }
public Vector2 Max { get; }
public Vector2 Size { get; }
public Vector2 Center { get; }
public bool IsEmpty { get; }
```

## Methods

### Centered(float, float, float, float)

```csharp
public static UIRect Centered(float viewportWidth, float viewportHeight, float width, float height)
```

Creates a rectangle centered within a viewport of the given size.

### CenteredClamped(float, float, float, float, float, float)

```csharp
public static UIRect CenteredClamped(float viewportWidth, float viewportHeight, float maxWidth, float maxHeight, float horizontalMargin = 64, float verticalMargin = 48)
```

Creates a clamped, centered rectangle that respects minimum horizontal/vertical margins.

Signatures without a description:

```csharp
public static UIRect FromMinMax(Vector2 min, Vector2 max)
public UIRect Inset(float all)
public UIRect Inset(float horizontal, float vertical)
public UIRect Inset(float left, float top, float right, float bottom)
public UIRect SliceTop(float height, out UIRect remainder, float gap = 0)
public UIRect SliceBottom(float height, out UIRect remainder, float gap = 0)
public UIRect SliceLeft(float width, out UIRect remainder, float gap = 0)
public UIRect SliceRight(float width, out UIRect remainder, float gap = 0)
public void SplitHorizontal(float leftRatio, out UIRect left, out UIRect right, float gap = 0)
public void SplitVertical(float topRatio, out UIRect top, out UIRect bottom, float gap = 0)
public bool Contains(Vector2 point)
```

## Operators

```csharp
public static bool operator !=(UIRect left, UIRect right)
public static bool operator ==(UIRect left, UIRect right)
```
