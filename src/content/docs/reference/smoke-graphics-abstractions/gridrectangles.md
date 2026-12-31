---
title: "GridRectangles"
description: "Partitions a row-major grid into disjoint rectangles of equal labels, skipping zeros."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/GridRectangles.cs)

Partitions a row-major grid into disjoint rectangles of equal labels, skipping zeros.

```csharp
public ref struct GridRectangles
```

Starts at the first uncovered cell, grows along the row, then takes as many matching rows as possible.

## Constructors

```csharp
public GridRectangles(ReadOnlySpan<int> labels, int width, Span<bool> coverageScratch)
```

## Methods

```csharp
public bool MoveNext(out GridRectangle rectangle)
```

## Related types

[`GridRectangle`](/reference/smoke-graphics-abstractions/gridrectangle/)
