---
title: "InspectionCoordinateSpace"
description: "Explicit coordinate system, axis orientation, units, and projection conventions for reported vectors."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/InspectionContracts.cs)

Explicit coordinate system, axis orientation, units, and projection conventions for reported vectors.

```csharp
public sealed class InspectionCoordinateSpace
```

## Constructors

```csharp
public InspectionCoordinateSpace(string space, string handedness, string units, string rightAxis, string upAxis, string forwardAxis, string clipDepthRange, string matrixConvention)
```

## Properties

```csharp
public static InspectionCoordinateSpace SmokeWorld { get; }
public string Space { get; }
public string Handedness { get; }
public string Units { get; }
public string RightAxis { get; }
public string UpAxis { get; }
public string ForwardAxis { get; }
public string ClipDepthRange { get; }
public string MatrixConvention { get; }
```
