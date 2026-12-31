---
title: "SimulationReport"
description: "Interop contract v1 report (kind: \"simulation\") exported on demand to simulation.json using reflection-free UTF-8 JSON serialization."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Testing/SimulationReport.cs)

Interop contract v1 report (`kind: "simulation"`) exported on demand to `simulation.json` using reflection-free UTF-8 JSON serialization.

```csharp
public sealed record SimulationReport : IEquatable<SimulationReport>
```

## Constructors

### SimulationReport(int, string, string, string, ulong?, ulong?, SimulationReportStatus, string, SimulationTimingSummary?, SimulationHistorySummary?, IReadOnlyList&lt;SimulationCommandRecord>, SimulationIssue?, IReadOnlyList&lt;SimulationIssue>)

```csharp
public SimulationReport(int SchemaVersion, string Kind, string Scenario, string Checkpoint, ulong? FrameIndex, ulong? SimulationStep, SimulationReportStatus Status, string Phase, SimulationTimingSummary? Timing, SimulationHistorySummary? History, IReadOnlyList<SimulationCommandRecord> Commands, SimulationIssue? FirstDivergence, IReadOnlyList<SimulationIssue> Issues)
```

Interop contract v1 report (`kind: "simulation"`) exported on demand to `simulation.json` using reflection-free UTF-8 JSON serialization.

## Fields

```csharp
public const int CurrentSchemaVersion = 1
public const string SimulationKind = "simulation"
```

## Properties

### Seed

```csharp
public int? Seed { get; init; }
```

Optional deterministic seed used to reproduce the scenario.

### Parameters

```csharp
public IReadOnlyDictionary<string, string>? Parameters { get; init; }
```

Optional scenario parameters used to reproduce the run.

Signatures without a description:

```csharp
public int SchemaVersion { get; init; }
public string Kind { get; init; }
public string Scenario { get; init; }
public string Checkpoint { get; init; }
public ulong? FrameIndex { get; init; }
public ulong? SimulationStep { get; init; }
public SimulationReportStatus Status { get; init; }
public string Phase { get; init; }
public SimulationTimingSummary? Timing { get; init; }
public SimulationHistorySummary? History { get; init; }
public IReadOnlyList<SimulationCommandRecord> Commands { get; init; }
public SimulationIssue? FirstDivergence { get; init; }
public IReadOnlyList<SimulationIssue> Issues { get; init; }
```

## Methods

```csharp
public static SimulationReport FromLoadFailure(string scenario, string checkpoint, Exception exception, bool canceled = false)
public void WriteUtf8Json(Utf8JsonWriter writer)
public string ToJsonString(bool indented = true)
public Task WriteToFileAsync(string path, CancellationToken cancellationToken = default)
public Task<string> WriteToRunDirectoryAsync(string runDirectory, CancellationToken cancellationToken = default)
public Task<(bool Succeeded, string? Path, Exception? Error)> TryWriteToRunDirectoryAsync(string runDirectory, CancellationToken cancellationToken = default)
```

## Operators

```csharp
public static bool operator !=(SimulationReport? left, SimulationReport? right)
public static bool operator ==(SimulationReport? left, SimulationReport? right)
```

## Related types

[`SimulationCommandRecord`](/reference/smoke-testing/simulationcommandrecord/), [`SimulationHistorySummary`](/reference/smoke-testing/simulationhistorysummary/), [`SimulationIssue`](/reference/smoke-testing/simulationissue/), [`SimulationReportStatus`](/reference/smoke-testing/simulationreportstatus/), [`SimulationTimingSummary`](/reference/smoke-testing/simulationtimingsummary/)
