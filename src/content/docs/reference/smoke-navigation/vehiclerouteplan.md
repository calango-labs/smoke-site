---
title: "VehicleRoutePlan"
description: "Result of planning a directed route across a VehicleRouteGraph."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](/source/src/Smoke.Navigation/VehicleRouteGraph.cs)

Result of planning a directed route across a [`VehicleRouteGraph`](/reference/smoke-navigation/vehicleroutegraph/).

```csharp
public sealed class VehicleRoutePlan
```

## Constructors

```csharp
public VehicleRoutePlan(VehicleRouteStatus status, int[] nodeIds, int[] segmentIds, float totalLengthMeters)
```

## Properties

```csharp
public VehicleRouteStatus Status { get; }
public int[] NodeIds { get; }
public int[] SegmentIds { get; }
public float TotalLengthMeters { get; }
public bool IsValid { get; }
```

## Related types

[`VehicleRouteStatus`](/reference/smoke-navigation/vehicleroutestatus/)
