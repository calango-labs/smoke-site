---
title: "InterpolatedPosition"
description: "Keeps the positions of one simulated body after its last two fixed steps and blends them for presentation with SimulationFrameStep.InterpolationAlpha."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Core`](/reference/smoke-core/), assembly `Smoke.Core`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Core/InterpolatedPosition.cs)

Keeps the positions of one simulated body after its last two fixed steps and blends them for presentation with [`SimulationFrameStep.InterpolationAlpha`](/reference/smoke-core/simulationframestep/). The simulation stays authoritative: callers read the blended value only to draw, never to decide gameplay. The presented position trails the simulation by at most one step.

```csharp
public struct InterpolatedPosition
```

## Constructors

```csharp
public InterpolatedPosition(Vector3 position)
```

## Properties

```csharp
public readonly Vector3 Previous { get; }
public readonly Vector3 Current { get; }
```

## Methods

### Advance(Vector3)

```csharp
public void Advance(Vector3 stepped)
```

Records the authoritative position after one fixed step. Call once per step, after it ran.

### Snap(Vector3)

```csharp
public void Snap(Vector3 position)
```

Discards the history so the next sample shows `position` without blending.

### Sample(Vector3, double, float)

```csharp
public Vector3 Sample(Vector3 authoritative, double alpha, float maxStepDistance)
```

Returns the position to draw this frame. When `authoritative` differs from the last recorded step, the body moved outside the fixed steps (teleport, load, harness) and the history snaps to it. A step longer than `maxStepDistance` is treated the same way, so a teleport inside a step never renders as a sweep across the world.
