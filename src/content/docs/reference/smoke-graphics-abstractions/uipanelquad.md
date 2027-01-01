---
title: "UIPanelQuad"
description: "A solid or image-backed UI panel emitted alongside MSDF glyph quads."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/UITypography.cs)

A solid or image-backed UI panel emitted alongside MSDF glyph quads.

```csharp
public readonly struct UIPanelQuad
```

## Constructors

### UIPanelQuad(Vector2, Vector2, UIColorRgba, UIColorRgba, float, float)

```csharp
public UIPanelQuad(Vector2 minPosition, Vector2 maxPosition, UIColorRgba fillColor, UIColorRgba borderColor, float borderThickness, float rotationRadians)
```

A solid panel rotated about its centre, with a border blended in over the pixels inside its edges.

### UIPanelQuad(Vector2, Vector2, Vector4, UIColorRgba, float, bool)

```csharp
public UIPanelQuad(Vector2 minPosition, Vector2 maxPosition, Vector4 imageUv, UIColorRgba borderColor, float borderThickness, bool circular = false)
```

Samples the UI image in a normalized UV rectangle (min U, min V, max U, max V).

Signatures without a description:

```csharp
public UIPanelQuad(Vector2 minPosition, Vector2 maxPosition, UIColorRgba fillColor, UIColorRgba borderColor, float borderThickness)
public UIPanelQuad(Vector2 minPosition, Vector2 maxPosition, UIColorRgba fillColor, float rotationRadians)
```

## Properties

```csharp
public Vector2 MinPosition { get; }
public Vector2 MaxPosition { get; }
public UIColorRgba FillColor { get; }
public UIColorRgba BorderColor { get; }
public float BorderThickness { get; }
public float RotationRadians { get; }
public Vector4? ImageUv { get; }
public bool Circular { get; }
public byte ImageSlot { get; }
```

## Methods

### CreateSprite(Vector2, Vector2, Vector4, UIColorRgba, float)

```csharp
public static UIPanelQuad CreateSprite(Vector2 minPosition, Vector2 maxPosition, Vector4 uvRect, UIColorRgba tintColor, float rotationRadians = 0)
```

Samples the UI sprite atlas in a normalized UV rectangle (min U, min V, max U, max V) with tint and optional rotation.

## Related types

[`UIColorRgba`](/reference/smoke-graphics-abstractions/uicolorrgba/)
