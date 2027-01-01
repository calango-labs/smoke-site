---
title: "VisualImageComparer"
description: "Pure, GPU-free RGBA8 image comparator using max absolute per-channel error in 0..255 with explicit alpha handling, non-overlapping union masks, and highlighted diff output."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection.Visual`](/reference/smoke-inspection-visual/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/Visual/VisualComparison.cs)

Pure, GPU-free RGBA8 image comparator using max absolute per-channel error in 0..255 with explicit alpha handling, non-overlapping union masks, and highlighted diff output.

```csharp
public static class VisualImageComparer
```

## Fields

```csharp
public const string FormatMismatchCode = "VISUAL_FORMAT_MISMATCH"
public const string ColorSpaceMismatchCode = "VISUAL_COLOR_SPACE_MISMATCH"
public const string OrientationMismatchCode = "VISUAL_ORIENTATION_MISMATCH"
public const string DimensionMismatchCode = "VISUAL_DIMENSION_MISMATCH"
public const string RegressionCode = "VISUAL_REGRESSION"
```

## Methods

```csharp
public static VisualComparisonResult Compare(VisualImageBuffer actual, VisualImageBuffer reference, VisualComparisonOptions options)
```

## Related types

[`VisualComparisonOptions`](/reference/smoke-inspection-visual/visualcomparisonoptions/), [`VisualComparisonResult`](/reference/smoke-inspection-visual/visualcomparisonresult/), [`VisualImageBuffer`](/reference/smoke-inspection-visual/visualimagebuffer/)
