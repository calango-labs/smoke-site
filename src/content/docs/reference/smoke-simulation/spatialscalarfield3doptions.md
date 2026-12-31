---
title: "SpatialScalarField3DOptions"
description: "Configuration for a sparse 3D scalar field (SpatialScalarField3D)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Simulation`](/reference/smoke-simulation/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Simulation/SpatialScalarField3D.cs)

Configuration for a sparse 3D scalar field ([`SpatialScalarField3D`](/reference/smoke-simulation/spatialscalarfield3d/)).

```csharp
public readonly struct SpatialScalarField3DOptions : IEquatable<SpatialScalarField3DOptions>
```

## Properties

### CellSizeMeters

```csharp
public float CellSizeMeters { get; init; }
```

Edge length of each cubic voxel cell in meters.

### MaxActiveCells

```csharp
public int MaxActiveCells { get; init; }
```

Hard upper bound on simultaneously active cells (bounds memory strictly).

### DissipationRatePerSecond

```csharp
public float DissipationRatePerSecond { get; init; }
```

Exponential dissipation rate in `1/s` (0 disables decay).

### DiffusionRate

```csharp
public float DiffusionRate { get; init; }
```

Isotropic 3D diffusion coefficient in `m^2/s` (0 disables neighbor spreading).

### SleepThreshold

```csharp
public float SleepThreshold { get; init; }
```

Cells whose scalar value falls below this threshold are deactivated and pruned.

### MaxCellValue

```csharp
public float MaxCellValue { get; init; }
```

Upper clamp for cell scalar values (must be positive and finite).

### WorldBounds

```csharp
public BoundingBox3? WorldBounds { get; init; }
```

Optional world-space absorbing boundary; cells outside these bounds remain zero.

Signatures without a description:

```csharp
public static SpatialScalarField3DOptions Default { get; }
```

## Operators

```csharp
public static bool operator !=(SpatialScalarField3DOptions left, SpatialScalarField3DOptions right)
public static bool operator ==(SpatialScalarField3DOptions left, SpatialScalarField3DOptions right)
```

## Related types

[`BoundingBox3`](/reference/smoke-mathematics/boundingbox3/)
