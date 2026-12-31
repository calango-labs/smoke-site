---
title: "ArticulatedBodyRig"
description: "Generic, anatomy-agnostic articulated physics rig supporting passive ragdoll, true partial ragdoll (dynamic vs velocity-driven kinematic bodies), optional solver-native active angular servos, localized impulse application, stability queries, and clean pooling lifecycle."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/ArticulatedBodyRig.cs)

Generic, anatomy-agnostic articulated physics rig supporting passive ragdoll, true partial ragdoll (dynamic vs velocity-driven kinematic bodies), optional solver-native active angular servos, localized impulse application, stability queries, and clean pooling lifecycle.

```csharp
public sealed class ArticulatedBodyRig : IDisposable
```

## Constructors

### ArticulatedBodyRig(PhysicsWorld, ArticulatedRigDefinition, uint)

```csharp
public ArticulatedBodyRig(PhysicsWorld world, ArticulatedRigDefinition definition, uint collisionGroupId)
```

Preallocates a parked articulated rig that owns zero bodies or constraints until activated.

## Properties

```csharp
public ArticulatedRigDefinition Definition { get; }
public uint CollisionGroupId { get; }
public bool IsActive { get; }
public bool IsActiveDriveEnabled { get; }
public ulong DynamicBodyMask { get; }
public int BodyCount { get; }
public int JointCount { get; }
public int ActiveBodyCount { get; }
public int ActiveConstraintCount { get; }
public int ActiveServoCount { get; }
```

## Methods

### Reserve(PhysicsWorld, ArticulatedRigDefinition, int)

```csharp
public static void Reserve(PhysicsWorld world, ArticulatedRigDefinition definition, int rigCount)
```

Reserves world bookkeeping capacity for pooled articulated rigs.

### Activate(ReadOnlySpan&lt;PhysicsBodyState>, ulong, bool)

```csharp
public void Activate(ReadOnlySpan<PhysicsBodyState> initialStates, ulong dynamicBodyMask = 18446744073709551615, bool enableActiveDrive = false)
```

Atomically validates inputs and activates all bodies directly at their initial world poses and velocities. Bodies whose bit in `dynamicBodyMask` is 0 start kinematic (true partial ragdoll). Angular servos are only allocated in the solver when `enableActiveDrive` is true.

### ActivateAtRestPose(Vector3, Quaternion, Vector3, Vector3, ulong, bool)

```csharp
public void ActivateAtRestPose(Vector3 rootWorldPosition, Quaternion rootWorldOrientation, Vector3 initialLinearVelocity = default, Vector3 initialAngularVelocity = default, ulong dynamicBodyMask = 18446744073709551615, bool enableActiveDrive = false)
```

Activates the rig in its definition rest pose transformed by `rootWorldPosition` and `rootWorldOrientation`, with optional uniform initial linear and angular velocity.

### SetDynamicBodyMask(ulong, bool)

```csharp
public void SetDynamicBodyMask(ulong dynamicBodyMask, bool preserveVelocities = true)
```

Switches body modes without recreating bodies. Joints are suspended while both endpoints are kinematic. Making the root kinematic removes its explicit root drives.

### DriveKinematicBodies(ReadOnlySpan&lt;PhysicsBodyState>, float)

```csharp
public void DriveKinematicBodies(ReadOnlySpan<PhysicsBodyState> targetStates, float deltaSeconds)
```

Drives all kinematic bodies (bits cleared in [`ArticulatedBodyRig.DynamicBodyMask`](/reference/smoke-physics/articulatedbodyrig/)) toward `targetStates` over `deltaSeconds` using velocity-based kinematic integration so attached dynamic limbs receive physically consistent velocity coupling through the solver.

### SetActiveDriveEnabled(bool)

```csharp
public void SetActiveDriveEnabled(bool enabled)
```

Enables or disables solver-native angular servos on all joints. When disabled, servo constraints are removed from the solver so passive ragdolls pay zero active-control cost.

### SetJointDriveWeight(int, float)

```csharp
public void SetJointDriveWeight(int jointIndex, float weight)
```

Sets the per-joint drive weight in \[0, 1\] for a specific joint.

### SetJointDriveWeights(ReadOnlySpan&lt;float>)

```csharp
public void SetJointDriveWeights(ReadOnlySpan<float> weights)
```

Sets all per-joint drive weights in \[0, 1\] without heap allocations.

### SetTargetPose(ReadOnlySpan&lt;Quaternion>, in PhysicalDriveSettings)

```csharp
public void SetTargetPose(ReadOnlySpan<Quaternion> targetBodyWorldOrientations, in PhysicalDriveSettings drive)
```

Updates relative angular servo targets for all joints from desired world-space body orientations. Requires [`ArticulatedBodyRig.IsActiveDriveEnabled`](/reference/smoke-physics/articulatedbodyrig/) to be true. Zero heap allocations.

### SetRootDrive(int, Vector3, Quaternion, in RootDriveSettings)

```csharp
public void SetRootDrive(int rootBodyIndex, Vector3 targetPosition, Quaternion targetOrientation, in RootDriveSettings settings)
```

Configures explicit, bounded single-body orientation and/or position servo control on a chosen root body. Pass [`RootDriveSettings.Disabled`](/reference/smoke-physics/rootdrivesettings/) to remove root servos so the rig responds freely to gravity.

### TryApplyLinearImpulse(int, Vector3)

```csharp
public bool TryApplyLinearImpulse(int bodyIndex, Vector3 impulse)
```

Attempts to apply a localized linear impulse through the center of mass of `bodyIndex`. Returns `false` without mutating physics state if disposed, inactive, invalid index, kinematic, or zero/non-finite impulse.

### TryApplyAngularImpulse(int, Vector3)

```csharp
public bool TryApplyAngularImpulse(int bodyIndex, Vector3 angularImpulse)
```

Attempts to apply a localized angular impulse to `bodyIndex`. Returns `false` without mutating physics state if disposed, inactive, invalid index, kinematic, or zero/non-finite impulse.

### TryApplyImpulseAtPoint(int, Vector3, Vector3)

```csharp
public bool TryApplyImpulseAtPoint(int bodyIndex, Vector3 impulse, Vector3 worldPoint)
```

Attempts to apply a localized world-space impulse at `worldPoint` on `bodyIndex`, producing both linear and angular velocity response through BepuPhysics without waking unrelated rigs.

### TryGetBodyId(int, out PhysicsBodyId)

```csharp
public bool TryGetBodyId(int bodyIndex, out PhysicsBodyId bodyId)
```

Attempts to retrieve the live [`PhysicsBodyId`](/reference/smoke-physics/physicsbodyid/) for `bodyIndex`.

### GetBodyState(int)

```csharp
public PhysicsBodyState GetBodyState(int bodyIndex)
```

Gets the current world-space physical state of `bodyIndex`.

### ReadBodyStates(Span&lt;PhysicsBodyState>)

```csharp
public void ReadBodyStates(Span<PhysicsBodyState> destination)
```

Copies all live body states into `destination` with zero heap allocations.

### EvaluateStability()

```csharp
public RigStabilityMetrics EvaluateStability()
```

Evaluates on-demand linear/angular speeds, kinetic energy, and awake/sleeping counts. Zero allocations.

### CaptureDiagnostics()

```csharp
public ArticulatedRigDiagnostics CaptureDiagnostics()
```

Captures an on-demand diagnostics snapshot including orientation errors vs target pose. Zero allocations.

### Deactivate()

```csharp
public void Deactivate()
```

Removes all constraints and bodies from the physics world (constraints before bodies) and resets internal target and drive state so the rig can be cleanly reused from a pool without leaving residual world state.

Signatures without a description:

```csharp
public void Dispose()
```

## Related types

[`ArticulatedRigDefinition`](/reference/smoke-physics/articulatedrigdefinition/), [`ArticulatedRigDiagnostics`](/reference/smoke-physics/articulatedrigdiagnostics/), [`PhysicalDriveSettings`](/reference/smoke-physics/physicaldrivesettings/), [`PhysicsBodyId`](/reference/smoke-physics/physicsbodyid/), [`PhysicsBodyState`](/reference/smoke-physics/physicsbodystate/), [`PhysicsWorld`](/reference/smoke-physics/physicsworld/), [`RigStabilityMetrics`](/reference/smoke-physics/rigstabilitymetrics/), [`RootDriveSettings`](/reference/smoke-physics/rootdrivesettings/)
