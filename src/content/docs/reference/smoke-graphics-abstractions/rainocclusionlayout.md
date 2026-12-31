---
title: "RainOcclusionLayout"
description: "Layout of the rain occlusion map: the height in world metres of the highest static surface over each cell of a square window around the camera."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/SurfaceWetness.cs)

Layout of the rain occlusion map: the height in world metres of the highest static surface over each cell of a square window around the camera. A surface below the height of its cell is under cover. Cells are addressed by their world cell coordinates wrapped to the resolution, so the window moves with the camera by rewriting only the cells it uncovers.

```csharp
public static class RainOcclusionLayout
```

## Fields

### Open

```csharp
public const float Open = -1E+30
```

A cell open to the sky down to any depth.

### Unknown

```csharp
public const float Unknown = 1E+30
```

A cell not measured yet: everything in it counts as covered, so nothing wets before it is known.

Signatures without a description:

```csharp
public const int Resolution = 128
public const int HighResolution = 256
public const int MinResolution = 16
public const int MaxResolution = 1024
public const float CellSize = 0.5
public const int CellCount = 16384
```

## Methods

### IsValidResolution(int)

```csharp
public static bool IsValidResolution(int resolution)
```

Returns whether `resolution` is a supported power-of-two grid size.

### ResolutionForCellCount(int)

```csharp
public static int ResolutionForCellCount(int cellCount)
```

Returns the power-of-two resolution corresponding to `cellCount`, or 0 if invalid.

### CellOf(float, float)

```csharp
public static (int X, int Z) CellOf(float x, float z)
```

The world cell that contains a horizontal position.

### IndexOf(int, int)

```csharp
public static int IndexOf(int cellX, int cellZ)
```

The index in the default-resolution map of a world cell.

### IndexOf(int, int, int)

```csharp
public static int IndexOf(int cellX, int cellZ, int resolution)
```

The index in a map of `resolution` cells per side of a world cell.

### WindowOrigin(Vector3)

```csharp
public static (int X, int Z) WindowOrigin(Vector3 center)
```

The world cell at the low corner of the default-resolution window centred on a position.

### WindowOrigin(Vector3, int)

```csharp
public static (int X, int Z) WindowOrigin(Vector3 center, int resolution)
```

The world cell at the low corner of a window of `resolution` cells per side centred on a position.
