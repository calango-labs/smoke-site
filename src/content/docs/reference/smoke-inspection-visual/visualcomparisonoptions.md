---
title: "VisualComparisonOptions"
description: "Explicit tolerance, alpha policy, and rectangular masks for pure RGBA visual comparison."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection.Visual`](/reference/smoke-inspection-visual/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/Visual/VisualComparison.cs)

Explicit tolerance, alpha policy, and rectangular masks for pure RGBA visual comparison.

```csharp
public sealed record VisualComparisonOptions : IEquatable<VisualComparisonOptions>
```

## Constructors

```csharp
public VisualComparisonOptions()
```

## Properties

```csharp
public int ChannelTolerance { get; init; }
public double MaxDivergentFraction { get; init; }
public VisualAlphaComparisonMode AlphaMode { get; init; }
public IReadOnlyList<VisualMaskRectangle> Masks { get; init; }
```

## Methods

```csharp
public void ValidateBoundsOnly()
public void Validate(int imageWidth, int imageHeight)
```

## Operators

```csharp
public static bool operator !=(VisualComparisonOptions? left, VisualComparisonOptions? right)
public static bool operator ==(VisualComparisonOptions? left, VisualComparisonOptions? right)
```

## Related types

[`VisualAlphaComparisonMode`](/reference/smoke-inspection-visual/visualalphacomparisonmode/), [`VisualMaskRectangle`](/reference/smoke-inspection-visual/visualmaskrectangle/)
