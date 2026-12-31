---
title: "ViewportOverlayRectangle"
description: "A filled rectangle in drawable pixels, measured from the top left."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ViewportOverlayRectangle.cs)

A filled rectangle in drawable pixels, measured from the top left.

```csharp
public readonly struct ViewportOverlayRectangle : IEquatable<ViewportOverlayRectangle>
```

## Constructors

### ViewportOverlayRectangle(Vector4, Vector4)

```csharp
public ViewportOverlayRectangle(Vector4 Bounds, Vector4 Color)
```

A filled rectangle in drawable pixels, measured from the top left.

- `Bounds`: X, Y, width and height in pixels.
- `Color`: Linear RGB and straight alpha in the range 0–1.

## Properties

### Bounds

```csharp
public Vector4 Bounds { get; init; }
```

X, Y, width and height in pixels.

### Color

```csharp
public Vector4 Color { get; init; }
```

Linear RGB and straight alpha in the range 0–1.

## Operators

```csharp
public static bool operator !=(ViewportOverlayRectangle left, ViewportOverlayRectangle right)
public static bool operator ==(ViewportOverlayRectangle left, ViewportOverlayRectangle right)
```
