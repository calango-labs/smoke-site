---
title: "GridCellLayout"
description: "Square-cell grid geometry using an inclusive outer edge for pointer selection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/UI/GridCellLayout.cs)

Square-cell grid geometry using an inclusive outer edge for pointer selection.

```csharp
public readonly struct GridCellLayout : IEquatable<GridCellLayout>
```

## Constructors

### GridCellLayout(Vector2, int, int, float)

```csharp
public GridCellLayout(Vector2 Origin, int Columns, int Rows, float CellSize)
```

Square-cell grid geometry using an inclusive outer edge for pointer selection.

## Properties

```csharp
public Vector2 Origin { get; init; }
public int Columns { get; init; }
public int Rows { get; init; }
public float CellSize { get; init; }
```

## Methods

```csharp
public static float FitCellSize(float width, float height, int columns, int rows, float maxCellSize)
public bool TryHitTest(Vector2 point, out int cellX, out int cellY)
```

## Operators

```csharp
public static bool operator !=(GridCellLayout left, GridCellLayout right)
public static bool operator ==(GridCellLayout left, GridCellLayout right)
```
