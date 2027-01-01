---
title: "ReportContractEnvelope"
description: "Parsed envelope extracted from any of the four contract v1 JSON reports."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/InspectionReportValidator.cs)

Parsed envelope extracted from any of the four contract v1 JSON reports.

```csharp
public sealed record ReportContractEnvelope : IEquatable<ReportContractEnvelope>
```

## Constructors

### ReportContractEnvelope(int, string, string, string, long?, long?, string, int, string?)

```csharp
public ReportContractEnvelope(int SchemaVersion, string Kind, string Scenario, string Checkpoint, long? FrameIndex, long? SimulationStep, string Status, int IssueCount, string? SourcePath = null)
```

Parsed envelope extracted from any of the four contract v1 JSON reports.

## Properties

```csharp
public int SchemaVersion { get; init; }
public string Kind { get; init; }
public string Scenario { get; init; }
public string Checkpoint { get; init; }
public long? FrameIndex { get; init; }
public long? SimulationStep { get; init; }
public string Status { get; init; }
public int IssueCount { get; init; }
public string? SourcePath { get; init; }
```

## Operators

```csharp
public static bool operator !=(ReportContractEnvelope? left, ReportContractEnvelope? right)
public static bool operator ==(ReportContractEnvelope? left, ReportContractEnvelope? right)
```
