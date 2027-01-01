---
title: "CameraInspection"
description: "Immutable copy of the observed camera state and derived orthonormal basis."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/InspectionContracts.cs)

Immutable copy of the observed camera state and derived orthonormal basis.

```csharp
public sealed class CameraInspection
```

## Constructors

```csharp
public CameraInspection(Vector3? position, Vector3? target, Vector3? up, Vector3? forward, Vector3? right, CameraProjectionInspection projection, bool frustumAvailable, string? frustumUnavailableReason)
```

## Properties

```csharp
public Vector3? Position { get; }
public Vector3? Target { get; }
public Vector3? Up { get; }
public Vector3? Forward { get; }
public Vector3? Right { get; }
public CameraProjectionInspection Projection { get; }
public bool FrustumAvailable { get; }
public string? FrustumUnavailableReason { get; }
```

## Related types

[`CameraProjectionInspection`](/reference/smoke-inspection/cameraprojectioninspection/)
