---
title: "VisualComparisonResult"
description: "Outcome of a pure RGBA8 visual comparison, including an optional highlighted diff image."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection.Visual`](/reference/smoke-inspection-visual/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/Visual/VisualComparison.cs)

Outcome of a pure RGBA8 visual comparison, including an optional highlighted diff image.

```csharp
public sealed record VisualComparisonResult : IEquatable<VisualComparisonResult>
```

## Constructors

### VisualComparisonResult(bool, string?, string?, VisualComparisonMetrics?, VisualImageBuffer?)

```csharp
public VisualComparisonResult(bool Passed, string? FailureCode, string? FailureMessage, VisualComparisonMetrics? Metrics, VisualImageBuffer? DiffImage)
```

Outcome of a pure RGBA8 visual comparison, including an optional highlighted diff image.

## Properties

```csharp
public bool Passed { get; init; }
public string? FailureCode { get; init; }
public string? FailureMessage { get; init; }
public VisualComparisonMetrics? Metrics { get; init; }
public VisualImageBuffer? DiffImage { get; init; }
```

## Operators

```csharp
public static bool operator !=(VisualComparisonResult? left, VisualComparisonResult? right)
public static bool operator ==(VisualComparisonResult? left, VisualComparisonResult? right)
```

## Related types

[`VisualComparisonMetrics`](/reference/smoke-inspection-visual/visualcomparisonmetrics/), [`VisualImageBuffer`](/reference/smoke-inspection-visual/visualimagebuffer/)
