---
title: "VisualEvaluationRunner"
description: "Writes actual.png, diff.png, and visual.json without ever overwriting approved references."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection.Visual`](/reference/smoke-inspection-visual/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/Visual/VisualReport.cs)

Writes `actual.png`, `diff.png`, and `visual.json` without ever overwriting approved references.

```csharp
public static class VisualEvaluationRunner
```

## Fields

```csharp
public const string ReferenceMissingCode = "VISUAL_REFERENCE_MISSING"
public const string InvalidPngCode = "VISUAL_INVALID_PNG"
public const string InvalidConfigCode = "VISUAL_INVALID_CONFIG"
public const string WriteFailedCode = "VISUAL_WRITE_FAILED"
```

## Methods

```csharp
public static VisualEvaluationOutcome Evaluate(string runRoot, string scenario, string checkpoint, VisualImageBuffer actualImage, string referencePath, string profileKey, VisualComparisonOptions options, VisualCaptureMetadata capture, int? frameIndex, int? simulationStep, ulong? presentedFrameIndex, string view, bool candidateMode = false)
```

## Related types

[`VisualCaptureMetadata`](/reference/smoke-inspection-visual/visualcapturemetadata/), [`VisualComparisonOptions`](/reference/smoke-inspection-visual/visualcomparisonoptions/), [`VisualEvaluationOutcome`](/reference/smoke-inspection-visual/visualevaluationoutcome/), [`VisualImageBuffer`](/reference/smoke-inspection-visual/visualimagebuffer/)
