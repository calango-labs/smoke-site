---
title: "VehicleRouteNode"
description: "Immutable waypoint node in a VehicleRouteGraph."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/VehicleRouteGraph.cs)

Immutable waypoint node in a [`VehicleRouteGraph`](/reference/smoke-navigation/vehicleroutegraph/).

```csharp
public readonly struct VehicleRouteNode : IEquatable<VehicleRouteNode>
```

## Constructors

### VehicleRouteNode(int, Vector3, long)

```csharp
public VehicleRouteNode(int NodeId, Vector3 Position, long RegionId = 0)
```

Immutable waypoint node in a [`VehicleRouteGraph`](/reference/smoke-navigation/vehicleroutegraph/).

## Properties

```csharp
public int NodeId { get; init; }
public Vector3 Position { get; init; }
public long RegionId { get; init; }
```

## Operators

```csharp
public static bool operator !=(VehicleRouteNode left, VehicleRouteNode right)
public static bool operator ==(VehicleRouteNode left, VehicleRouteNode right)
```
