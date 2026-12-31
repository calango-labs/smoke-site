---
title: "GridRectangle"
description: "An axis-aligned rectangle covering cells of one nonzero label in a grid."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/GridRectangles.cs)

An axis-aligned rectangle covering cells of one nonzero label in a grid.

```csharp
public readonly struct GridRectangle : IEquatable<GridRectangle>
```

## Constructors

### GridRectangle(int, int, int, int, int)

```csharp
public GridRectangle(int X, int Y, int Width, int Height, int Label)
```

An axis-aligned rectangle covering cells of one nonzero label in a grid.

## Properties

```csharp
public int X { get; init; }
public int Y { get; init; }
public int Width { get; init; }
public int Height { get; init; }
public int Label { get; init; }
```

## Operators

```csharp
public static bool operator !=(GridRectangle left, GridRectangle right)
public static bool operator ==(GridRectangle left, GridRectangle right)
```
