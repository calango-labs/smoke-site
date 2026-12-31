---
title: "InterpolatedPose"
description: "Position and orientation of one simulated body after its last two fixed steps, blended for presentation with SimulationFrameStep.InterpolationAlpha: Lerp for the position and Slerp for the orientation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Core`](/reference/smoke-core/), assembly `Smoke.Core`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Core/InterpolatedPose.cs)

Position and orientation of one simulated body after its last two fixed steps, blended for presentation with [`SimulationFrameStep.InterpolationAlpha`](/reference/smoke-core/simulationframestep/): `Lerp` for the position and `Slerp` for the orientation. Like [`InterpolatedPosition`](/reference/smoke-core/interpolatedposition/), it only feeds drawing; gameplay keeps reading the simulated pose.

```csharp
public struct InterpolatedPose
```

## Constructors

```csharp
public InterpolatedPose(Vector3 position, Quaternion orientation)
```

## Properties

```csharp
public readonly Vector3 CurrentPosition { get; }
public readonly Quaternion CurrentOrientation { get; }
```

## Methods

### Advance(Vector3, Quaternion)

```csharp
public void Advance(Vector3 position, Quaternion orientation)
```

Records the authoritative pose after one fixed step. Call once per step, after it ran.

### Snap(Vector3, Quaternion)

```csharp
public void Snap(Vector3 position, Quaternion orientation)
```

Discards the history so the next sample shows this pose without blending.

### Sample(Vector3, Quaternion, double, float)

```csharp
public (Vector3 Position, Quaternion Orientation) Sample(Vector3 position, Quaternion orientation, double alpha, float maxStepDistance)
```

Returns the pose to draw this frame. A pose that differs from the last recorded step moved outside the fixed steps and snaps; so does a step that travels farther than `maxStepDistance`.
