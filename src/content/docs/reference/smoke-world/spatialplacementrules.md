---
title: "SpatialPlacementRules"
description: "Consumer-supplied thresholds for validating a 3D station or object placement."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/SpatialPlacementValidator.cs)

Consumer-supplied thresholds for validating a 3D station or object placement.

```csharp
public readonly struct SpatialPlacementRules : IEquatable<SpatialPlacementRules>
```

## Constructors

### SpatialPlacementRules(float, float, float, float, bool)

```csharp
public SpatialPlacementRules(float MaxSlopeRadians = 0.5235988, float MinSupportRatio = 0.8, float MaxSupportHeightDeltaMeters = 0.35, float ClearanceMarginMeters = 0.05, bool SnapToSurface = true)
```

Consumer-supplied thresholds for validating a 3D station or object placement.

## Properties

```csharp
public float MaxSlopeRadians { get; init; }
public float MinSupportRatio { get; init; }
public float MaxSupportHeightDeltaMeters { get; init; }
public float ClearanceMarginMeters { get; init; }
public bool SnapToSurface { get; init; }
```

## Operators

```csharp
public static bool operator !=(SpatialPlacementRules left, SpatialPlacementRules right)
public static bool operator ==(SpatialPlacementRules left, SpatialPlacementRules right)
```
