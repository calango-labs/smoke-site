---
title: "InspectionDetail"
description: "A single key/value diagnostic entry attached to an InspectionIssue."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/InspectionContracts.cs)

A single key/value diagnostic entry attached to an [`InspectionIssue`](/reference/smoke-inspection/inspectionissue/).

```csharp
public readonly struct InspectionDetail : IEquatable<InspectionDetail>
```

## Constructors

### InspectionDetail(string, InspectionDetailValue)

```csharp
public InspectionDetail(string Key, InspectionDetailValue Value)
```

A single key/value diagnostic entry attached to an [`InspectionIssue`](/reference/smoke-inspection/inspectionissue/).

## Properties

```csharp
public string Key { get; init; }
public InspectionDetailValue Value { get; init; }
```

## Operators

```csharp
public static bool operator !=(InspectionDetail left, InspectionDetail right)
public static bool operator ==(InspectionDetail left, InspectionDetail right)
```

## Related types

[`InspectionDetailValue`](/reference/smoke-inspection/inspectiondetailvalue/)
