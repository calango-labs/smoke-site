---
title: "VisualDiffBounds"
description: "Tight axis-aligned pixel rectangle enclosing all divergent unmasked pixels."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection.Visual`](/reference/smoke-inspection-visual/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/Visual/VisualComparison.cs)

Tight axis-aligned pixel rectangle enclosing all divergent unmasked pixels.

```csharp
public readonly struct VisualDiffBounds : IEquatable<VisualDiffBounds>
```

## Constructors

### VisualDiffBounds(int, int, int, int)

```csharp
public VisualDiffBounds(int X, int Y, int Width, int Height)
```

Tight axis-aligned pixel rectangle enclosing all divergent unmasked pixels.

## Properties

```csharp
public int X { get; init; }
public int Y { get; init; }
public int Width { get; init; }
public int Height { get; init; }
```

## Operators

```csharp
public static bool operator !=(VisualDiffBounds left, VisualDiffBounds right)
public static bool operator ==(VisualDiffBounds left, VisualDiffBounds right)
```
