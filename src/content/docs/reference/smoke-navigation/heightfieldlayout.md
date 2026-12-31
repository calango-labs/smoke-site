---
title: "HeightfieldLayout"
description: "Shared geometry constants and bitmask indexing for 16×16 layered heightfield tiles."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/NavigationGrid.cs)

Shared geometry constants and bitmask indexing for 16×16 layered heightfield tiles.

```csharp
public static class HeightfieldLayout
```

## Fields

### Size

```csharp
public const int Size = 16
```

The number of columns along each side of a tile.

### MaxLevels

```csharp
public const int MaxLevels = 2
```

The number of walkable surfaces a column can hold.

### HeightUnit

```csharp
public const float HeightUnit = 0.25
```

The height of one height unit, in cells.

### MaxStep

```csharp
public const int MaxStep = 2
```

The largest height difference, in units, that one move can climb or descend.

### Clearance

```csharp
public const int Clearance = 8
```

The smallest height difference, in units, between two surfaces of a column.

### ColumnCount

```csharp
public const int ColumnCount = 256
```

The number of columns of a tile.

### CellCount

```csharp
public const int CellCount = 512
```

The number of surfaces of a tile, counting every level of every column.

### MaskWords

```csharp
public const int MaskWords = 8
```

The number of 64-bit words of a surface mask.

## Methods

### InRange(NavigationCell)

```csharp
public static bool InRange(NavigationCell cell)
```

Whether a cell names a surface inside a tile.

### Index(int, int, int)

```csharp
public static int Index(int x, int y, int level = 0)
```

The surface index `(level * 16 + y) * 16 + x` used by masks and height arrays.

### Index(NavigationCell)

```csharp
public static int Index(NavigationCell cell)
```

The surface index of a cell.

### Cell(int)

```csharp
public static NavigationCell Cell(int index)
```

The cell of a surface index.

### IsSet(ReadOnlySpan&lt;ulong>, int)

```csharp
public static bool IsSet(ReadOnlySpan<ulong> mask, int index)
```

Whether one bit of a surface mask is set.

### SetBit(Span&lt;ulong>, int)

```csharp
public static void SetBit(Span<ulong> mask, int index)
```

Sets one bit of a surface mask.

### ClearBit(Span&lt;ulong>, int)

```csharp
public static void ClearBit(Span<ulong> mask, int index)
```

Clears one bit of a surface mask.

### Set(Span&lt;ulong>, int, bool)

```csharp
public static void Set(Span<ulong> mask, int index, bool value)
```

Sets or clears one bit of a surface mask.

### Combine(ReadOnlySpan&lt;ulong>, ReadOnlySpan&lt;ulong>, Span&lt;ulong>)

```csharp
public static void Combine(ReadOnlySpan<ulong> walkable, ReadOnlySpan<ulong> blocked, Span<ulong> destination)
```

Writes the walkable surfaces that are not blocked. An empty overlay blocks nothing.

### CombineKeepingStart(ReadOnlySpan&lt;ulong>, ReadOnlySpan&lt;ulong>, NavigationCell, Span&lt;ulong>)

```csharp
public static void CombineKeepingStart(ReadOnlySpan<ulong> baseMask, ReadOnlySpan<ulong> blocked, NavigationCell start, Span<ulong> destination)
```

Combines a layout and an overlay, then reopens the start cell if the base layout allows it.

### ComputeChecksum(int, ReadOnlySpan&lt;ulong>, ReadOnlySpan&lt;byte>, ReadOnlySpan&lt;ulong>)

```csharp
public static ulong ComputeChecksum(int regionId, ReadOnlySpan<ulong> walkable, ReadOnlySpan<byte> heights, ReadOnlySpan<ulong> blocked)
```

An FNV-1a hash of the region id, of whether each surface is left open by `blocked`, and of the height of every open surface. An empty overlay blocks nothing. Saved navigation compares it, so its value is part of the format.

## Related types

[`NavigationCell`](/reference/smoke-navigation/navigationcell/)
