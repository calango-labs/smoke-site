---
title: "VehicleRoutePlan"
description: "Result of planning a directed route across a VehicleRouteGraph."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/VehicleRouteGraph.cs)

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
