---
title: "ColorGrade"
description: "Display-referred colour grading applied after tone mapping."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ColorGrade.cs)

Display-referred colour grading applied after tone mapping.

```csharp
public readonly struct ColorGrade : IEquatable<ColorGrade>
```

## Constructors

### ColorGrade(float, float, float, Vector3, Vector3)

```csharp
public ColorGrade(float Saturation, float Contrast, float Olive, Vector3 ShadowTint, Vector3 HighlightTint)
```

Display-referred colour grading applied after tone mapping.

- `Saturation`: 1 keeps colours; below 1 desaturates.
- `Contrast`: 1 keeps contrast; contrast pivots around mid grey.
- `Olive`: 0..1: pulls saturated greens toward olive and khaki.
- `ShadowTint`: Multiplier for dark tones.
- `HighlightTint`: Multiplier for bright tones.

## Properties

### Saturation

```csharp
public float Saturation { get; init; }
```

1 keeps colours; below 1 desaturates.

### Contrast

```csharp
public float Contrast { get; init; }
```

1 keeps contrast; contrast pivots around mid grey.

### Olive

```csharp
public float Olive { get; init; }
```

0..1: pulls saturated greens toward olive and khaki.

### ShadowTint

```csharp
public Vector3 ShadowTint { get; init; }
```

Multiplier for dark tones.

### HighlightTint

```csharp
public Vector3 HighlightTint { get; init; }
```

Multiplier for bright tones.

### None

```csharp
public static ColorGrade None { get; }
```

No grading.

Signatures without a description:

```csharp
public bool IsIdentity { get; }
```

## Operators

```csharp
public static bool operator !=(ColorGrade left, ColorGrade right)
public static bool operator ==(ColorGrade left, ColorGrade right)
```
