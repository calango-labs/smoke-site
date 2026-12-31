---
title: "NavigationGrid"
description: "A width × height grid of navigation regions where regionId = y * Width + x."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/NavigationGrid.cs)

A width × height grid of navigation regions where `regionId = y * Width + x`.

```csharp
public readonly struct NavigationGrid : IEquatable<NavigationGrid>
```

## Constructors

### NavigationGrid(int, int)

```csharp
public NavigationGrid(int width, int height)
```

Creates a grid of at least one region on each axis.

## Properties

### Width

```csharp
public int Width { get; }
```

The number of regions along X.

### Height

```csharp
public int Height { get; }
```

The number of regions along Y.

### RegionCount

```csharp
public int RegionCount { get; }
```

The number of regions in the grid.

## Methods

### GetRegion(int, int)

```csharp
public int GetRegion(int x, int y)
```

The id of the region at grid coordinates `x`, `y`.

### GetCoordinates(int)

```csharp
public (int X, int Y) GetCoordinates(int regionId)
```

The grid coordinates of a region id.

### ValidateRegion(int)

```csharp
public void ValidateRegion(int regionId)
```

Throws `ArgumentOutOfRangeException` when the id is not a region of the grid.

### GetRegionAt(Vector3)

```csharp
public int GetRegionAt(Vector3 position)
```

The region whose tile contains a world position in world cell units, or -1 outside the grid. Region `(rx, ry)` covers the columns `16 rx` to `16 rx + 15` on X and `16 ry` to `16 ry + 15` on Z.

## Operators

```csharp
public static bool operator !=(NavigationGrid left, NavigationGrid right)
public static bool operator ==(NavigationGrid left, NavigationGrid right)
```
