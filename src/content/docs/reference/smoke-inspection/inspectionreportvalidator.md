---
title: "InspectionReportValidator"
description: "Reflection-free, Native AOT-safe contract validator and cross-report correlator for simulation.json, inspection.json, spatial.json, and visual.json."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/InspectionReportValidator.cs)

Reflection-free, Native AOT-safe contract validator and cross-report correlator for `simulation.json`, `inspection.json`, `spatial.json`, and `visual.json`.

```csharp
public static class InspectionReportValidator
```

## Methods

### CorrelateCheckpoint(IReadOnlyList&lt;ReportContractEnvelope>)

```csharp
public static ReportValidationResult CorrelateCheckpoint(IReadOnlyList<ReportContractEnvelope> reports)
```

Verifies that multiple reports sharing a checkpoint name refer to the same scenario, frameIndex, and simulationStep. Fails if two reports share a checkpoint name with divergent state indices.

Signatures without a description:

```csharp
public static ReportValidationResult ValidateFile(string filePath, string expectedKind)
public static ReportValidationResult ValidateUtf8(ReadOnlySpan<byte> utf8Json, string expectedKind)
```

## Related types

[`ReportContractEnvelope`](/reference/smoke-inspection/reportcontractenvelope/), [`ReportValidationResult`](/reference/smoke-inspection/reportvalidationresult/)
