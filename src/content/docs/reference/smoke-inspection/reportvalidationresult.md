---
title: "ReportValidationResult"
description: "Result of validating one or more JSON reports against the v1 interoperability contract."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/InspectionReportValidator.cs)

Result of validating one or more JSON reports against the v1 interoperability contract.

```csharp
public sealed record ReportValidationResult : IEquatable<ReportValidationResult>
```

## Constructors

### ReportValidationResult(bool, ReportContractEnvelope?, IReadOnlyList&lt;InspectionIssue>)

```csharp
public ReportValidationResult(bool Passed, ReportContractEnvelope? Envelope, IReadOnlyList<InspectionIssue> Issues)
```

Result of validating one or more JSON reports against the v1 interoperability contract.

## Properties

```csharp
public bool Passed { get; init; }
public ReportContractEnvelope? Envelope { get; init; }
public IReadOnlyList<InspectionIssue> Issues { get; init; }
```

## Operators

```csharp
public static bool operator !=(ReportValidationResult? left, ReportValidationResult? right)
public static bool operator ==(ReportValidationResult? left, ReportValidationResult? right)
```

## Related types

[`InspectionIssue`](/reference/smoke-inspection/inspectionissue/), [`ReportContractEnvelope`](/reference/smoke-inspection/reportcontractenvelope/)
