---
title: "VehicleDeformationLattice"
description: "Accumulates plastic impacts into a 24-node volumetric vehicle lattice while enforcing a structural safety cage (outer crumple zones absorb up to 0.42 m; engine core and rocker sills 0.20 m; occupant cabin cage 0.08 m)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Vehicles`](/reference/smoke-vehicles/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Vehicles/VehicleDeformationLattice.cs)

Accumulates plastic impacts into a 24-node volumetric vehicle lattice while enforcing a structural safety cage (outer crumple zones absorb up to 0.42 m; engine core and rocker sills 0.20 m; occupant cabin cage 0.08 m).

```csharp
public static class VehicleDeformationLattice
```

## Fields

```csharp
public const float OuterCrumpleMaxCrushMeters = 0.42
public const float FrontLowerApronMaxCrushMeters = 0.34
public const float EngineAndSillMaxCrushMeters = 0.2
public const float CabinSafetyCageMaxCrushMeters = 0.08
```

## Methods

```csharp
public static void GetNodeLimits(int ix, int iy, int iz, out float maxCrushMeters, out float stiffness)
public static void ApplyImpact(ref MeshDeformationLattice lattice, Vector3 localPoint, Vector3 localInward, Vector3 halfSize, float severity, float radiusNormalized = 1.25)
```

## Related types

[`MeshDeformationLattice`](/reference/smoke-graphics-abstractions/meshdeformationlattice/)
