---
title: "InspectionIssue"
description: "An actionable diagnostic emitted during scene inspection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/InspectionContracts.cs)

An actionable diagnostic emitted during scene inspection.

```csharp
public sealed class InspectionIssue
```

## Constructors

```csharp
public InspectionIssue(string code, InspectionIssueSeverity severity, string message, string? entityId = null, IReadOnlyList<InspectionDetail>? details = null)
```

## Properties

```csharp
public string Code { get; }
public InspectionIssueSeverity Severity { get; }
public string Message { get; }
public string? EntityId { get; }
public IReadOnlyList<InspectionDetail> Details { get; }
```

## Methods

```csharp
public bool TryGetDetail(string key, out InspectionDetailValue value)
```

## Related types

[`InspectionDetail`](/reference/smoke-inspection/inspectiondetail/), [`InspectionDetailValue`](/reference/smoke-inspection/inspectiondetailvalue/), [`InspectionIssueSeverity`](/reference/smoke-inspection/inspectionissueseverity/)
