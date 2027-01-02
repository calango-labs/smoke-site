---
title: "VisualMaskRectangle"
description: "Explicit rectangular exclusion zone requiring a human-readable justification."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection.Visual`](/reference/smoke-inspection-visual/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/Visual/VisualComparison.cs)

Explicit rectangular exclusion zone requiring a human-readable justification.

```csharp
public readonly struct VisualMaskRectangle : IEquatable<VisualMaskRectangle>
```

## Constructors

### VisualMaskRectangle(int, int, int, int, string)

```csharp
public VisualMaskRectangle(int X, int Y, int Width, int Height, string Reason)
```

Explicit rectangular exclusion zone requiring a human-readable justification.

## Properties

```csharp
public int X { get; init; }
public int Y { get; init; }
public int Width { get; init; }
public int Height { get; init; }
public string Reason { get; init; }
```

## Operators

```csharp
public static bool operator !=(VisualMaskRectangle left, VisualMaskRectangle right)
public static bool operator ==(VisualMaskRectangle left, VisualMaskRectangle right)
```
