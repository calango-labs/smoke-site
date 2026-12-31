---
title: "LinearColor"
description: "Portable linear RGB / RGBA color value and color-science conversions (sRGB transfer function, Kelvin correlated color temperature, and perceptual Oklab interpolation) for shaders, lighting presets, and materials."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Mathematics`](/reference/smoke-mathematics/), assembly `Smoke.Mathematics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Mathematics/LinearColor.cs)

Portable linear RGB / RGBA color value and color-science conversions (sRGB transfer function, Kelvin correlated color temperature, and perceptual Oklab interpolation) for shaders, lighting presets, and materials.

```csharp
public readonly struct LinearColor : IEquatable<LinearColor>
```

## Constructors

```csharp
public LinearColor(float r, float g, float b, float a = 1)
public LinearColor(Vector3 rgb, float a = 1)
```

## Properties

```csharp
public static LinearColor Black { get; }
public static LinearColor White { get; }
public float R { get; }
public float G { get; }
public float B { get; }
public float A { get; }
```

## Methods

### Clamp01()

```csharp
public LinearColor Clamp01()
```

Clamps RGB components to \[0, 1\] for bounded SDR contracts.

### FromSrgb8(byte, byte, byte, byte)

```csharp
public static LinearColor FromSrgb8(byte r, byte g, byte b, byte a = 255)
```

Converts an 8-bit sRGB color (0..255 per channel) to linear RGB using the exact IEC 61966-2-1 transfer function.

### FromSrgb(float, float, float, float)

```csharp
public static LinearColor FromSrgb(float r, float g, float b, float a = 1)
```

Converts a normalized sRGB color in \[0, 1\] to linear RGB using the exact IEC 61966-2-1 transfer function.

### FromSrgbHex(uint, float)

```csharp
public static LinearColor FromSrgbHex(uint rgbHex, float alpha = 1)
```

Converts a 24-bit sRGB hex value (0xRRGGBB) to linear RGB.

### ToSrgb()

```csharp
public Vector4 ToSrgb()
```

Converts this linear color to normalized sRGB \[0, 1\] using the exact IEC 61966-2-1 transfer function.

### FromKelvin(float)

```csharp
public static LinearColor FromKelvin(float kelvin)
```

Computes a linear RGB light color from a correlated color temperature in Kelvin (1000 K to 40000 K), useful for physically grounded sunlight, golden hour, overcast sky, and artificial beacons.

### LerpOklab(LinearColor, LinearColor, float)

```csharp
public static LinearColor LerpOklab(LinearColor from, LinearColor to, float t)
```

Interpolates between two linear colors in Björn Ottosson's perceptual Oklab color space, avoiding the muddy grey midpoint of direct RGB lerping during time-of-day and horizon transitions.

Signatures without a description:

```csharp
public Vector3 ToVector3()
public Vector4 ToVector4()
public static float SrgbToLinear(float srgb)
public static float LinearToSrgb(float linear)
```

## Operators

```csharp
public static bool operator !=(LinearColor left, LinearColor right)
public static bool operator ==(LinearColor left, LinearColor right)
```
