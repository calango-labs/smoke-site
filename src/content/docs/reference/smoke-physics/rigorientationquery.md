---
title: "RigOrientationQuery"
description: "Stateless geometric orientation queries for any rigid body segment without assuming humanoid bone names or layout."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/RigQueries.cs)

Stateless geometric orientation queries for any rigid body segment without assuming humanoid bone names or layout.

```csharp
public static class RigOrientationQuery
```

## Methods

### Evaluate(in PhysicsBodyState, Vector3, Vector3, Vector3, Vector3?)

```csharp
public static RigOrientationResult Evaluate(in PhysicsBodyState referenceBody, Vector3 localForwardAxis, Vector3 localUpAxis, Vector3 worldUp, Vector3? fallbackPlanarForward = null)
```

Evaluates the orientation of `referenceBody` relative to `worldUp` using caller-defined body-local forward and up axes. Projects a stable planar heading onto the support plane even when the primary forward axis is nearly parallel to `worldUp`.

## Related types

[`PhysicsBodyState`](/reference/smoke-physics/physicsbodystate/), [`RigOrientationResult`](/reference/smoke-physics/rigorientationresult/)
