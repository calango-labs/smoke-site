---
title: "CameraProjectionInspection"
description: "Observed perspective projection parameters."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/InspectionContracts.cs)

Observed perspective projection parameters.

```csharp
public sealed class CameraProjectionInspection
```

## Constructors

```csharp
public CameraProjectionInspection(string type, float? verticalFovRadians, float? nearPlane, float? farPlane, int? viewportWidth, int? viewportHeight, float? aspectRatio)
```

## Properties

```csharp
public string Type { get; }
public float? VerticalFovRadians { get; }
public float? NearPlane { get; }
public float? FarPlane { get; }
public int? ViewportWidth { get; }
public int? ViewportHeight { get; }
public float? AspectRatio { get; }
```
