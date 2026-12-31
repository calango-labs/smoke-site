---
title: "VehicleRouteSegment"
description: "Directed road/lane segment in a VehicleRouteGraph."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](/source/src/Smoke.Navigation/VehicleRouteGraph.cs)

Directed road/lane segment in a [`VehicleRouteGraph`](/reference/smoke-navigation/vehicleroutegraph/).

```csharp
public readonly struct VehicleRouteSegment : IEquatable<VehicleRouteSegment>
```

## Constructors

### VehicleRouteSegment(int, int, int, float, float, float, float, long)

```csharp
public VehicleRouteSegment(int SegmentId, int FromNodeId, int ToNodeId, float LaneWidthMeters, float MinCurveRadiusMeters, float MaxSpeedMetersPerSecond, float LengthMeters, long RegionId = 0)
```

Directed road/lane segment in a [`VehicleRouteGraph`](/reference/smoke-navigation/vehicleroutegraph/).

## Properties

```csharp
public int SegmentId { get; init; }
public int FromNodeId { get; init; }
public int ToNodeId { get; init; }
public float LaneWidthMeters { get; init; }
public float MinCurveRadiusMeters { get; init; }
public float MaxSpeedMetersPerSecond { get; init; }
public float LengthMeters { get; init; }
public long RegionId { get; init; }
```

## Operators

```csharp
public static bool operator !=(VehicleRouteSegment left, VehicleRouteSegment right)
public static bool operator ==(VehicleRouteSegment left, VehicleRouteSegment right)
```
