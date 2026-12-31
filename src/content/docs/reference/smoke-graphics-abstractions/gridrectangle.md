---
title: "GridRectangle"
description: "An axis-aligned rectangle covering cells of one nonzero label in a grid."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/GridRectangles.cs)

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
