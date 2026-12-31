---
title: "SpatialScalarField3D"
description: "Sparse, bounded-memory 3D scalar field supporting continuous sources, trilinear sampling across arbitrary negative/positive world coordinates, isotropic diffusion, and exponential dissipation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Simulation`](/reference/smoke-simulation/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Simulation/SpatialScalarField3D.cs)

Sparse, bounded-memory 3D scalar field supporting continuous sources, trilinear sampling across arbitrary negative/positive world coordinates, isotropic diffusion, and exponential dissipation.

```csharp
public sealed class SpatialScalarField3D
```

Only active cells and their immediate 6-connected neighbors are updated during [`SpatialScalarField3D.Step`](/reference/smoke-simulation/spatialscalarfield3d/); inactive regions incur zero per-step work. All cell buffers and hash tables are pre-allocated at construction so steady-state stepping performs zero managed allocations.

Stability: diffusion uses the unconditionally stable convex neighbor weight `w = (1 - exp(-6 * D * dt / h^2)) / 6` (bounded in `[0, 1/6)`) combined with exact exponential decay `exp(-k * dt)` and integrated source emission, preventing oscillation, negative undershoot, or non-finite values even under arbitrarily large time steps.

## Constructors

```csharp
public SpatialScalarField3D(SpatialScalarField3DOptions? options = null)
```

## Properties

### LastSteppedCellCount

```csharp
public int LastSteppedCellCount { get; }
```

Number of cell evaluations performed during the most recent [`SpatialScalarField3D.Step`](/reference/smoke-simulation/spatialscalarfield3d/) call.

Signatures without a description:

```csharp
public SpatialScalarField3DOptions Options { get; }
public float CellSizeMeters { get; }
public int MaxActiveCells { get; }
public int ActiveCellCount { get; }
public int SourceCount { get; }
```

## Methods

### AddOrUpdateSource(int, Vector3, float, float)

```csharp
public void AddOrUpdateSource(int sourceId, Vector3 positionMeters, float emissionRatePerSecond, float radiusMeters = 0)
```

Adds or updates a continuous 3D scalar source.

### RemoveSource(int)

```csharp
public bool RemoveSource(int sourceId)
```

Removes a previously registered source. Safe and idempotent if not present.

### TryInjectImpulse(Vector3, float)

```csharp
public bool TryInjectImpulse(Vector3 positionMeters, float amount)
```

Injects an instantaneous scalar impulse into the cell containing `positionMeters`.

### Step(SimulationTime)

```csharp
public void Step(SimulationTime delta)
```

Advances the field by `delta` using [`SimulationTime`](/reference/smoke-core/simulationtime/) microseconds.

### Step(float)

```csharp
public void Step(float deltaSeconds)
```

Advances diffusion, source emission, and exponential dissipation by `deltaSeconds`. Zero-allocation in steady state and unconditionally stable for arbitrarily large finite steps.

### SampleCell(int, int, int)

```csharp
public float SampleCell(int cellX, int cellY, int cellZ)
```

Samples the exact value stored in integer cell `(cellX, cellY, cellZ)`.

### Sample(Vector3)

```csharp
public float Sample(Vector3 positionMeters)
```

Samples the field at an arbitrary 3D world position using trilinear interpolation across the 8 surrounding cell centers. Supports negative coordinates and crosses region boundaries seamlessly.

### Clear()

```csharp
public void Clear()
```

Clears all active cells and registered sources.

## Related types

[`SimulationTime`](/reference/smoke-core/simulationtime/), [`SpatialScalarField3DOptions`](/reference/smoke-simulation/spatialscalarfield3doptions/)
