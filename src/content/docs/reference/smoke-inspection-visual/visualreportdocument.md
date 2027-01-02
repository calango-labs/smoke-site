---
title: "VisualReportDocument"
description: "Interoperability contract v1 report document written to visual.json."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection.Visual`](/reference/smoke-inspection-visual/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/Visual/VisualReport.cs)

Interoperability contract v1 report document written to `visual.json`.

```csharp
public sealed record VisualReportDocument : IEquatable<VisualReportDocument>
```

## Constructors

```csharp
public VisualReportDocument()
```

## Fields

```csharp
public const int CurrentSchemaVersion = 1
public const string VisualKind = "visual"
```

## Properties

```csharp
public int SchemaVersion { get; init; }
public string Kind { get; init; }
public required string Scenario { get; init; }
public required string Checkpoint { get; init; }
public int? FrameIndex { get; init; }
public int? SimulationStep { get; init; }
public ulong? PresentedFrameIndex { get; init; }
public required string Status { get; init; }
public IReadOnlyList<VisualIssue> Issues { get; init; }
public string Mode { get; init; }
public string? View { get; init; }
public VisualCaptureMetadata? Capture { get; init; }
public VisualReferenceMetadata? Reference { get; init; }
public VisualComparisonOptions? Tolerances { get; init; }
public VisualComparisonMetrics? Metrics { get; init; }
public required VisualArtifactsMetadata Artifacts { get; init; }
```

## Operators

```csharp
public static bool operator !=(VisualReportDocument? left, VisualReportDocument? right)
public static bool operator ==(VisualReportDocument? left, VisualReportDocument? right)
```

## Related types

[`VisualArtifactsMetadata`](/reference/smoke-inspection-visual/visualartifactsmetadata/), [`VisualCaptureMetadata`](/reference/smoke-inspection-visual/visualcapturemetadata/), [`VisualComparisonMetrics`](/reference/smoke-inspection-visual/visualcomparisonmetrics/), [`VisualComparisonOptions`](/reference/smoke-inspection-visual/visualcomparisonoptions/), [`VisualIssue`](/reference/smoke-inspection-visual/visualissue/), [`VisualReferenceMetadata`](/reference/smoke-inspection-visual/visualreferencemetadata/)
