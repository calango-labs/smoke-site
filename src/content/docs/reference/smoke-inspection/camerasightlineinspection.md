---
title: "CameraSightlineInspection"
description: "Public class in Smoke.Inspection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/SubsystemInspection.cs)

```csharp
public sealed record CameraSightlineInspection : IEquatable<CameraSightlineInspection>
```

## Constructors

```csharp
public CameraSightlineInspection(string EntityId, LineOfSightStatus LineOfSight, string? UnavailableReason, Vector3 Origin, IReadOnlyList<Vector3> SampledTargetPoints, float? BlockerDistance, Vector3? BlockerHitPoint, string? BlockerLayer, bool PixelEvidenceAvailable = false, string PixelEvidenceNote = "Physical raycast alone does not prove full rasterized pixel occlusion.")
```

## Properties

```csharp
public string EntityId { get; init; }
public LineOfSightStatus LineOfSight { get; init; }
public string? UnavailableReason { get; init; }
public Vector3 Origin { get; init; }
public IReadOnlyList<Vector3> SampledTargetPoints { get; init; }
public float? BlockerDistance { get; init; }
public Vector3? BlockerHitPoint { get; init; }
public string? BlockerLayer { get; init; }
public bool PixelEvidenceAvailable { get; init; }
public string PixelEvidenceNote { get; init; }
```

## Operators

```csharp
public static bool operator !=(CameraSightlineInspection? left, CameraSightlineInspection? right)
public static bool operator ==(CameraSightlineInspection? left, CameraSightlineInspection? right)
```

## Related types

[`LineOfSightStatus`](/reference/smoke-inspection/lineofsightstatus/)
