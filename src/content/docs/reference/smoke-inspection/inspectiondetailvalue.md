---
title: "InspectionDetailValue"
description: "A trimming-safe typed value stored in InspectionIssue.Details."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/InspectionContracts.cs)

A trimming-safe typed value stored in [`InspectionIssue.Details`](/reference/smoke-inspection/inspectionissue/).

```csharp
public readonly struct InspectionDetailValue
```

## Properties

```csharp
public InspectionDetailKind Kind { get; }
public string? StringValue { get; }
public long Int64Value { get; }
public double DoubleValue { get; }
public bool BooleanValue { get; }
public Vector3 Vector3Value { get; }
public static InspectionDetailValue Null { get; }
```

## Methods

```csharp
public static InspectionDetailValue FromString(string? value)
public static InspectionDetailValue FromInt64(long value)
public static InspectionDetailValue FromDouble(double value)
public static InspectionDetailValue FromBoolean(bool value)
public static InspectionDetailValue FromVector3(Vector3 value)
```

## Related types

[`InspectionDetailKind`](/reference/smoke-inspection/inspectiondetailkind/)
