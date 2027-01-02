---
title: "VisualEvaluationOutcome"
description: "Result bundle produced by VisualEvaluationRunner.Evaluate."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection.Visual`](/reference/smoke-inspection-visual/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/Visual/VisualReport.cs)

Result bundle produced by [`VisualEvaluationRunner.Evaluate`](/reference/smoke-inspection-visual/visualevaluationrunner/).

```csharp
public sealed record VisualEvaluationOutcome : IEquatable<VisualEvaluationOutcome>
```

## Constructors

### VisualEvaluationOutcome(VisualReportDocument, string, string, string?)

```csharp
public VisualEvaluationOutcome(VisualReportDocument Report, string ReportPath, string ActualPath, string? DiffPath)
```

Result bundle produced by [`VisualEvaluationRunner.Evaluate`](/reference/smoke-inspection-visual/visualevaluationrunner/).

## Properties

```csharp
public VisualReportDocument Report { get; init; }
public string ReportPath { get; init; }
public string ActualPath { get; init; }
public string? DiffPath { get; init; }
```

## Operators

```csharp
public static bool operator !=(VisualEvaluationOutcome? left, VisualEvaluationOutcome? right)
public static bool operator ==(VisualEvaluationOutcome? left, VisualEvaluationOutcome? right)
```

## Related types

[`VisualReportDocument`](/reference/smoke-inspection-visual/visualreportdocument/)
