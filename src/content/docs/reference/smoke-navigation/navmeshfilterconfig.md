---
title: "NavMeshFilterConfig"
description: "Polygon inclusion flags and per-area traversal cost multipliers for NavMesh queries."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/NavMeshArea.cs)

Polygon inclusion flags and per-area traversal cost multipliers for NavMesh queries.

```csharp
public readonly struct NavMeshFilterConfig : IEquatable<NavMeshFilterConfig>
```

## Constructors

### NavMeshFilterConfig(NavMeshFlags, NavMeshFlags, float, float, float, float, float)

```csharp
public NavMeshFilterConfig(NavMeshFlags IncludeFlags, NavMeshFlags ExcludeFlags, float RoadCost = 0.85, float GrassCost = 1, float HazardCost = 4, float DoorCost = 2, float JumpCost = 1.5)
```

Polygon inclusion flags and per-area traversal cost multipliers for NavMesh queries.

## Properties

### AvoidHazards

```csharp
public static NavMeshFilterConfig AvoidHazards { get; }
```

Default filter for agents that avoid hazards: prefers roads and strongly penalizes hazard zones.

### IgnoreHazards

```csharp
public static NavMeshFilterConfig IgnoreHazards { get; }
```

Default filter for agents that ignore hazards: traverses hazards without aversion while weighting doors/jumps.

Signatures without a description:

```csharp
public NavMeshFlags IncludeFlags { get; init; }
public NavMeshFlags ExcludeFlags { get; init; }
public float RoadCost { get; init; }
public float GrassCost { get; init; }
public float HazardCost { get; init; }
public float DoorCost { get; init; }
public float JumpCost { get; init; }
```

## Operators

```csharp
public static bool operator !=(NavMeshFilterConfig left, NavMeshFilterConfig right)
public static bool operator ==(NavMeshFilterConfig left, NavMeshFilterConfig right)
```

## Related types

[`NavMeshFlags`](/reference/smoke-navigation/navmeshflags/)
