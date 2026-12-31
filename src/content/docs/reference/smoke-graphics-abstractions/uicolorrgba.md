---
title: "UIColorRgba"
description: "Packed 8-bit sRGB/alpha UI color convertible to linear shader floats."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/UITypography.cs)

Packed 8-bit sRGB/alpha UI color convertible to linear shader floats.

```csharp
public readonly struct UIColorRgba : IEquatable<UIColorRgba>
```

## Constructors

### UIColorRgba(byte, byte, byte, byte)

```csharp
public UIColorRgba(byte R, byte G, byte B, byte A = 255)
```

Packed 8-bit sRGB/alpha UI color convertible to linear shader floats.

## Properties

```csharp
public byte R { get; init; }
public byte G { get; init; }
public byte B { get; init; }
public byte A { get; init; }
```

## Methods

```csharp
public static UIColorRgba FromHexRgb(uint rgb, byte alpha = 255)
public UIColorRgba WithAlpha(byte alpha)
public Vector4 ToLinearVector4()
```

## Operators

```csharp
public static bool operator !=(UIColorRgba left, UIColorRgba right)
public static bool operator ==(UIColorRgba left, UIColorRgba right)
```
