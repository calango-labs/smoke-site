---
title: "VisualComparisonMetrics"
description: "Transparent summary metrics from comparing two compatible RGBA8 buffers."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection.Visual`](/reference/smoke-inspection-visual/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/Visual/VisualComparison.cs)

Transparent summary metrics from comparing two compatible RGBA8 buffers.

```csharp
public readonly struct VisualComparisonMetrics : IEquatable<VisualComparisonMetrics>
```

## Constructors

### VisualComparisonMetrics(long, long, long, long, double, int, double, VisualDiffBounds?)

```csharp
public VisualComparisonMetrics(long TotalPixels, long MaskedPixels, long ValidPixels, long DivergentPixels, double DivergentFraction, int MaxChannelError, double MeanChannelError, VisualDiffBounds? DiffBounds)
```

Transparent summary metrics from comparing two compatible RGBA8 buffers.

## Properties

```csharp
public long TotalPixels { get; init; }
public long MaskedPixels { get; init; }
public long ValidPixels { get; init; }
public long DivergentPixels { get; init; }
public double DivergentFraction { get; init; }
public int MaxChannelError { get; init; }
public double MeanChannelError { get; init; }
public VisualDiffBounds? DiffBounds { get; init; }
```

## Operators

```csharp
public static bool operator !=(VisualComparisonMetrics left, VisualComparisonMetrics right)
public static bool operator ==(VisualComparisonMetrics left, VisualComparisonMetrics right)
```

## Related types

[`VisualDiffBounds`](/reference/smoke-inspection-visual/visualdiffbounds/)
