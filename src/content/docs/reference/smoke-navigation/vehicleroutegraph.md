---
title: "VehicleRouteGraph"
description: "Directed 3D road/lane network decoupled from physical vehicles."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/VehicleRouteGraph.cs)

Directed 3D road/lane network decoupled from physical vehicles. Supports one-way segments, lane width, segment curvature radius, dynamic consumer-supplied blockages, and region streaming residency.

```csharp
public sealed class VehicleRouteGraph
```

## Constructors

```csharp
public VehicleRouteGraph()
```

## Properties

```csharp
public int NodeCount { get; }
public int SegmentCount { get; }
```

## Methods

### AddNode(int, Vector3, long)

```csharp
public void AddNode(int nodeId, Vector3 position, long regionId = 0)
```

Adds a directed-network node at a 3D world position.

### AddSegment(int, int, int, float, float, float, long)

```csharp
public void AddSegment(int segmentId, int fromNodeId, int toNodeId, float laneWidthMeters, float minCurveRadiusMeters = Infinity, float maxSpeedMetersPerSecond = 25, long regionId = 0)
```

Adds a one-way directed segment from `fromNodeId` to `toNodeId`.

### SetSegmentBlocked(int, bool)

```csharp
public bool SetSegmentBlocked(int segmentId, bool isBlocked)
```

Marks a segment as blocked or unblocked (consumer-supplied obstacle/closure).

### IsSegmentBlocked(int)

```csharp
public bool IsSegmentBlocked(int segmentId)
```

Returns whether a segment is currently marked blocked.

### SetRegionLoaded(long, bool)

```csharp
public void SetRegionLoaded(long regionId, bool isLoaded)
```

Marks a streamed world region as loaded or unloaded.

### IsRegionLoaded(long)

```csharp
public bool IsRegionLoaded(long regionId)
```

Returns whether a region is currently loaded (default true).

### IsSegmentTraversable(int, in VehicleNavigationProfile)

```csharp
public bool IsSegmentTraversable(int segmentId, in VehicleNavigationProfile profile)
```

Returns whether a segment is currently loaded, unblocked, and geometrically navigable by `profile`.

Signatures without a description:

```csharp
public bool TryGetNode(int nodeId, out VehicleRouteNode node)
public bool TryGetSegment(int segmentId, out VehicleRouteSegment segment)
```

## Related types

[`VehicleNavigationProfile`](/reference/smoke-navigation/vehiclenavigationprofile/), [`VehicleRouteNode`](/reference/smoke-navigation/vehicleroutenode/), [`VehicleRouteSegment`](/reference/smoke-navigation/vehicleroutesegment/)
