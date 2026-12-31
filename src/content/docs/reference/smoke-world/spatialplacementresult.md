---
title: "SpatialPlacementResult"
description: "Read-only result of validating a candidate 3D placement without mutating the scene."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/SpatialPlacementValidator.cs)

Read-only result of validating a candidate 3D placement without mutating the scene.

```csharp
public readonly struct SpatialPlacementResult : IEquatable<SpatialPlacementResult>
```

## Constructors

### SpatialPlacementResult(bool, SpatialPlacementFailureReason, Vector3, Quaternion, float, float)

```csharp
public SpatialPlacementResult(bool IsValid, SpatialPlacementFailureReason FailureReason, Vector3 ResolvedPosition, Quaternion ResolvedRotation, float SupportRatio, float MaxObservedSlopeRadians)
```

Read-only result of validating a candidate 3D placement without mutating the scene.

## Properties

```csharp
public bool IsValid { get; init; }
public SpatialPlacementFailureReason FailureReason { get; init; }
public Vector3 ResolvedPosition { get; init; }
public Quaternion ResolvedRotation { get; init; }
public float SupportRatio { get; init; }
public float MaxObservedSlopeRadians { get; init; }
```

## Operators

```csharp
public static bool operator !=(SpatialPlacementResult left, SpatialPlacementResult right)
public static bool operator ==(SpatialPlacementResult left, SpatialPlacementResult right)
```

## Related types

[`SpatialPlacementFailureReason`](/reference/smoke-world/spatialplacementfailurereason/)
