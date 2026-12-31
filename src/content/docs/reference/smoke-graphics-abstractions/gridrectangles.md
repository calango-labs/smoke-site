---
title: "GridRectangles"
description: "Partitions a row-major grid into disjoint rectangles of equal labels, skipping zeros."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/GridRectangles.cs)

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
