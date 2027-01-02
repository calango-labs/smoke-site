---
title: "PhysicsWorld"
description: "Owns a Bepu simulation and its memory."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/CharacterRecoverySpace.cs)

Owns a Bepu simulation and its memory. Access it from one thread and advance it with fixed time steps.

```csharp
public sealed class PhysicsWorld : IPhysicsReadView, ICollisionQueries, IFilteredRaycastSource, IRaycastSource, ISphereSweepSource, IDisposable
```

## Constructors

### PhysicsWorld(Vector3, int, int, int?, bool, JobCoordinator?)

```csharp
public PhysicsWorld(Vector3 gravity, int velocityIterationCount = 2, int substepCount = 2, int? workerThreadCount = null, bool deterministic = true, JobCoordinator? jobCoordinator = null)
```

Creates an empty world. Dispose it to release its memory.

- `gravity`: Acceleration in meters per second squared, usually negative on Y.
- `velocityIterationCount`: Solver velocity iterations per substep. Higher values cost more and stiffen contacts.
- `substepCount`: Solver substeps per step. Higher values cost more and stabilize stacks and constraints.
- `workerThreadCount`: Simulation threads, including the caller. Uses [`PhysicsWorld.RecommendedWorkerThreadCount`](/reference/smoke-physics/physicsworld/) when omitted.
- `deterministic`: Whether the solver uses its deterministic mode, at some cost.
- `jobCoordinator`: A shared thread pool. It overrides `workerThreadCount` and stays owned by the caller.

## Fields

### DefaultVelocityIterationCount

```csharp
public const int DefaultVelocityIterationCount = 2
```

The default number of solver velocity iterations per substep.

### DefaultSubstepCount

```csharp
public const int DefaultSubstepCount = 2
```

The default number of solver substeps per step.

## Properties

### BreakableConstraintCount

```csharp
public int BreakableConstraintCount { get; }
```

Number of constraints currently monitored for structural breakage.

### RecommendedWorkerThreadCount

```csharp
public static int RecommendedWorkerThreadCount { get; }
```

The default worker count for this machine: two fewer than its logical processors, and at least one.

### Gravity

```csharp
public Vector3 Gravity { get; }
```

The constant acceleration applied to dynamic bodies and character controllers.

### VelocityIterationCount

```csharp
public int VelocityIterationCount { get; }
```

The number of solver velocity iterations per substep.

### SubstepCount

```csharp
public int SubstepCount { get; }
```

The number of solver substeps per step.

### WorkerThreadCount

```csharp
public int WorkerThreadCount { get; }
```

The number of simulation threads, including the caller.

### JobCoordinator

```csharp
public JobCoordinator JobCoordinator { get; }
```

The thread pool that runs simulation work.

### Deterministic

```csharp
public bool Deterministic { get; }
```

Whether the solver uses its deterministic mode.

### SharedShapeCount

```csharp
public int SharedShapeCount { get; }
```

The number of registered shared shapes that have not been released.

## Methods

### ValidateCharacterRecoverySpace(Vector3, in CharacterRecoverySpaceQuery)

```csharp
public CharacterRecoverySpaceResult ValidateCharacterRecoverySpace(Vector3 candidateFeetPosition, in CharacterRecoverySpaceQuery query)
```

Validates whether an upright character capsule can be placed safely at `candidateFeetPosition` without mutating physics state or moving any controller. Checks ground support, slope limit, and full capsule clearance while excluding [`CharacterRecoverySpaceQuery.IgnoredCharacter`](/reference/smoke-physics/characterrecoveryspacequery/) and [`CharacterRecoverySpaceQuery.IgnoredNonCollidingGroup`](/reference/smoke-physics/characterrecoveryspacequery/).

### TryFindValidRecoverySpace(ReadOnlySpan&lt;Vector3>, in CharacterRecoverySpaceQuery, out CharacterRecoverySpaceResult, out int)

```csharp
public bool TryFindValidRecoverySpace(ReadOnlySpan<Vector3> candidateFeetPositions, in CharacterRecoverySpaceQuery query, out CharacterRecoverySpaceResult result, out int selectedIndex)
```

Evaluates an ordered list of candidate feet positions and returns the first spatially valid recovery space. Zero heap allocations. Does not mutate physics state.

### EnableAllocationTracking()

```csharp
public PhysicsAllocationTracker EnableAllocationTracking()
```

Enable once during profiler setup. The subscriptions share the lifetime of this world's timestepper.

### RegisterBreakableConstraint(PhysicsConstraintId, PhysicsBodyId, PhysicsBodyId, Vector3, Vector3, float, float)

```csharp
public void RegisterBreakableConstraint(PhysicsConstraintId constraintId, PhysicsBodyId bodyA, PhysicsBodyId bodyB, Vector3 localAnchorA, Vector3 localAnchorB, float breakDistance, float breakRelativeSpeed = Infinity)
```

Registers an existing two-body constraint to automatically break when anchor separation exceeds `breakDistance` or relative linear speed exceeds `breakRelativeSpeed`.

### EvaluateBreakableConstraints(Span&lt;PhysicsConstraintId>)

```csharp
public int EvaluateBreakableConstraints(Span<PhysicsConstraintId> brokenConstraintIds)
```

Evaluates registered breakable constraints without allocating, removing any that exceed their thresholds and writing up to `brokenConstraintIds`.Length broken IDs.

### AddCookedStatic(CookedCollisionShape, Vector3, Quaternion, CollisionFilter?)

```csharp
public PhysicsStaticId AddCookedStatic(CookedCollisionShape shape, Vector3 position, Quaternion orientation, CollisionFilter? filter = null)
```

Adds a static collider constructed from a pre-cooked [`CookedCollisionShape`](/reference/smoke-physics/cookedcollisionshape/).

### TryGetBodyInfo(PhysicsBodyId, out PhysicsBodyInfo)

```csharp
public bool TryGetBodyInfo(PhysicsBodyId body, out PhysicsBodyInfo info)
```

Reads shape, bounds, pose, and filter of a dynamic body without mutating or draining events.

### VisitColliderGeometry(IColliderGeometryVisitor, Vector3, float, float)

```csharp
public void VisitColliderGeometry(IColliderGeometryVisitor visitor, Vector3 observer, float rigidRange, float terrainRange)
```

Visits rigid colliders and character contact proxies from their current simulation poses.

### AddBallSocketConstraint(PhysicsBodyId, PhysicsBodyId, Vector3, Vector3, JointSpringSettings?)

```csharp
public PhysicsConstraintId AddBallSocketConstraint(PhysicsBodyId bodyA, PhysicsBodyId bodyB, Vector3 localOffsetA, Vector3 localOffsetB, JointSpringSettings? spring = null)
```

Constrains two local points on `bodyA` and `bodyB` to coincide.

### AddSwingLimitConstraint(PhysicsBodyId, PhysicsBodyId, Vector3, Vector3, float, JointSpringSettings?)

```csharp
public PhysicsConstraintId AddSwingLimitConstraint(PhysicsBodyId bodyA, PhysicsBodyId bodyB, Vector3 axisLocalA, Vector3 axisLocalB, float maxSwingAngleRadians, JointSpringSettings? spring = null)
```

Restricts the angle between body-local axes to at most `maxSwingAngleRadians`.

### AddTwistLimitConstraint(PhysicsBodyId, PhysicsBodyId, Quaternion, Quaternion, float, float, JointSpringSettings?)

```csharp
public PhysicsConstraintId AddTwistLimitConstraint(PhysicsBodyId bodyA, PhysicsBodyId bodyB, Quaternion localBasisA, Quaternion localBasisB, float minTwistRadians, float maxTwistRadians, JointSpringSettings? spring = null)
```

Restricts relative twist around the Z axis of `localBasisA` and `localBasisB`.

### AddAngularServoConstraint(PhysicsBodyId, PhysicsBodyId, Quaternion, JointSpringSettings, JointServoSettings)

```csharp
public PhysicsConstraintId AddAngularServoConstraint(PhysicsBodyId bodyA, PhysicsBodyId bodyB, Quaternion targetRelativeRotationLocalA, JointSpringSettings spring, JointServoSettings servo)
```

Adds an angular motor servo driving `bodyB` to `targetRelativeRotationLocalA` relative to `bodyA`.

### UpdateAngularServo(PhysicsConstraintId, Quaternion, JointSpringSettings, JointServoSettings)

```csharp
public void UpdateAngularServo(PhysicsConstraintId constraintId, Quaternion targetRelativeRotationLocalA, JointSpringSettings spring, JointServoSettings servo)
```

Updates target orientation and motor gains for an active angular servo without allocating.

### AddOneBodyAngularServoConstraint(PhysicsBodyId, Quaternion, JointSpringSettings, JointServoSettings)

```csharp
public PhysicsConstraintId AddOneBodyAngularServoConstraint(PhysicsBodyId body, Quaternion targetOrientation, JointSpringSettings spring, JointServoSettings servo)
```

Adds a single-body angular servo driving `body` toward `targetOrientation`.

### UpdateOneBodyAngularServo(PhysicsConstraintId, Quaternion, JointSpringSettings, JointServoSettings)

```csharp
public void UpdateOneBodyAngularServo(PhysicsConstraintId constraintId, Quaternion targetOrientation, JointSpringSettings spring, JointServoSettings servo)
```

Updates target orientation and motor gains for a single-body angular servo without allocating.

### AddOneBodyLinearServoConstraint(PhysicsBodyId, Vector3, JointSpringSettings, JointServoSettings)

```csharp
public PhysicsConstraintId AddOneBodyLinearServoConstraint(PhysicsBodyId body, Vector3 targetPosition, JointSpringSettings spring, JointServoSettings servo)
```

Adds a single-body linear servo driving `body` toward `targetPosition`.

### UpdateOneBodyLinearServo(PhysicsConstraintId, Vector3, JointSpringSettings, JointServoSettings)

```csharp
public void UpdateOneBodyLinearServo(PhysicsConstraintId constraintId, Vector3 targetPosition, JointSpringSettings spring, JointServoSettings servo)
```

Updates target position and motor gains for a single-body linear servo without allocating.

### RemoveConstraint(PhysicsConstraintId)

```csharp
public void RemoveConstraint(PhysicsConstraintId constraintId)
```

Removes a solver constraint from the simulation.

### VisitContacts(IContactVisitor, Vector3, float)

```csharp
public void VisitContacts(IContactVisitor visitor, Vector3 observer, float range)
```

Visits the contacts of rigid bodies near `observer` as the last step left them.

It only reads the solver. Contact events, such as [`VehicleController.DrainContacts`](/reference/smoke-physics/vehiclecontroller/), stay for the game, and a world that never calls it does no extra work. Characters move by sweeps and have no contacts here, except for their contact proxies.

### RegisterSharedBoxShape(Vector3)

```csharp
public PhysicsShapeId RegisterSharedBoxShape(Vector3 size)
```

Registers a reusable box shape in the BepuPhysics narrow-phase shape cache.

### RegisterSharedCapsuleShape(float, float)

```csharp
public PhysicsShapeId RegisterSharedCapsuleShape(float radius, float cylinderLength)
```

Registers a reusable upright capsule shape in the BepuPhysics narrow-phase shape cache.

### ReleaseSharedShape(PhysicsShapeId)

```csharp
public void ReleaseSharedShape(PhysicsShapeId shapeId)
```

Releases a previously registered shared shape after all referencing static colliders are removed.

### AddStaticBox(Vector3, Vector3)

```csharp
public PhysicsStaticId AddStaticBox(Vector3 size, Vector3 position)
```

Adds a stationary box given its full dimensions and world-space center.

### AddStaticBox(Vector3, Vector3, Quaternion, CollisionFilter?)

```csharp
public PhysicsStaticId AddStaticBox(Vector3 size, Vector3 position, Quaternion orientation, CollisionFilter? filter = null)
```

Adds an oriented box given its full dimensions, world-space center and orientation.

A rotated box can represent a ramp: its rotated top face is the walking surface.

### AddStaticBoxes(ReadOnlySpan&lt;StaticBoxSpec>, Span&lt;PhysicsStaticId>)

```csharp
public void AddStaticBoxes(ReadOnlySpan<StaticBoxSpec> specs, Span<PhysicsStaticId> destination)
```

Batch-adds stationary box colliders, pre-reserving internal capacity once to avoid incremental reallocations during chunk streaming.

### RemoveStatics(ReadOnlySpan&lt;PhysicsStaticId>)

```csharp
public void RemoveStatics(ReadOnlySpan<PhysicsStaticId> staticIds)
```

Removes a batch of previously added static colliders and releases owned (non-shared) shape buffers.

### AddStaticBoxTrigger(Vector3, Vector3, TriggerZoneKind, uint)

```csharp
public PhysicsStaticId AddStaticBoxTrigger(Vector3 size, Vector3 position, TriggerZoneKind zoneKind = TriggerZoneKind.Generic, uint userTag = 0)
```

Adds a non-blocking volumetric box trigger registered with [`CollisionLayer.Trigger`](/reference/smoke-physics/collisionlayer/).

### AddStaticBoxTrigger(Vector3, Vector3, Quaternion, TriggerZoneKind, uint)

```csharp
public PhysicsStaticId AddStaticBoxTrigger(Vector3 size, Vector3 position, Quaternion orientation, TriggerZoneKind zoneKind = TriggerZoneKind.Generic, uint userTag = 0)
```

Adds an oriented non-blocking volumetric box trigger registered with [`CollisionLayer.Trigger`](/reference/smoke-physics/collisionlayer/).

### AddStaticShape(PhysicsShapeId, Vector3)

```csharp
public PhysicsStaticId AddStaticShape(PhysicsShapeId shapeId, Vector3 position)
```

Adds a stationary collider reusing a registered [`PhysicsShapeId`](/reference/smoke-physics/physicsshapeid/).

### AddStaticShape(PhysicsShapeId, Vector3, Quaternion, CollisionFilter?)

```csharp
public PhysicsStaticId AddStaticShape(PhysicsShapeId shapeId, Vector3 position, Quaternion orientation, CollisionFilter? filter = null)
```

Adds an oriented stationary collider reusing a registered [`PhysicsShapeId`](/reference/smoke-physics/physicsshapeid/).

### AddStaticShapeTrigger(PhysicsShapeId, Vector3, TriggerZoneKind, uint)

```csharp
public PhysicsStaticId AddStaticShapeTrigger(PhysicsShapeId shapeId, Vector3 position, TriggerZoneKind zoneKind = TriggerZoneKind.Generic, uint userTag = 0)
```

Adds a non-blocking volumetric trigger reusing a registered [`PhysicsShapeId`](/reference/smoke-physics/physicsshapeid/).

### AddStaticShapeTrigger(PhysicsShapeId, Vector3, Quaternion, TriggerZoneKind, uint)

```csharp
public PhysicsStaticId AddStaticShapeTrigger(PhysicsShapeId shapeId, Vector3 position, Quaternion orientation, TriggerZoneKind zoneKind = TriggerZoneKind.Generic, uint userTag = 0)
```

Adds an oriented non-blocking volumetric trigger reusing a registered [`PhysicsShapeId`](/reference/smoke-physics/physicsshapeid/).

### AddStaticSphere(float, Vector3, CollisionFilter?)

```csharp
public PhysicsStaticId AddStaticSphere(float radius, Vector3 position, CollisionFilter? filter = null)
```

Adds a stationary sphere collider.

### AddStaticHeightmapChunk(in WorldHeightmapDescriptor, int, int, ReadOnlySpan&lt;ushort>, int, CollisionFilter?, Vector3)

```csharp
public PhysicsStaticId AddStaticHeightmapChunk(in WorldHeightmapDescriptor descriptor, int chunkX, int chunkZ, ReadOnlySpan<ushort> heightSamples, int sampleStep = 1, CollisionFilter? filter = null, Vector3 origin = default)
```

Adds a static terrain chunk mesh built directly from a 16-bit heightmap slice.

### RemoveStatic(PhysicsStaticId)

```csharp
public void RemoveStatic(PhysicsStaticId staticId)
```

Removes a previously added static collider and releases owned (non-shared) shape buffers.

### AddDynamicBox(Vector3, Vector3, float, CollisionFilter?, bool)

```csharp
public PhysicsBodyId AddDynamicBox(Vector3 size, Vector3 position, float mass, CollisionFilter? filter = null, bool continuousCollision = false)
```

Adds a box at rest given its full dimensions, world-space center and mass.

`continuousCollision` is described in [`PhysicsWorld.AddDynamicSphere`](/reference/smoke-physics/physicsworld/).

### AddDynamicBox(Vector3, Vector3, Quaternion, float, CollisionFilter?, bool)

```csharp
public PhysicsBodyId AddDynamicBox(Vector3 size, Vector3 position, Quaternion orientation, float mass, CollisionFilter? filter = null, bool continuousCollision = false)
```

Adds an oriented box at rest given its full dimensions, world-space center, orientation and mass.

`continuousCollision` is described in [`PhysicsWorld.AddDynamicSphere`](/reference/smoke-physics/physicsworld/).

### AddKinematicBox(Vector3, Vector3, Quaternion, CollisionFilter?)

```csharp
public PhysicsBodyId AddKinematicBox(Vector3 size, Vector3 position, Quaternion orientation, CollisionFilter? filter = null)
```

Adds an oriented kinematic box at rest given its full dimensions, world-space center and orientation.

Contacts and gravity never move the body. Move it with [`PhysicsWorld.DriveKinematicBody`](/reference/smoke-physics/physicsworld/), for example as a platform, lift or door. `filter` defaults to [`CollisionFilter.DefaultDynamic`](/reference/smoke-physics/collisionfilter/), because queries limited to [`CollisionLayer.WorldStatic`](/reference/smoke-physics/collisionlayer/) expect geometry that stays in place.

### AddDynamicCompoundBox(ReadOnlySpan&lt;(Vector3 Size, Vector3 LocalOffset, float Mass)>, Vector3, Quaternion, CollisionFilter?, bool)

```csharp
public PhysicsBodyId AddDynamicCompoundBox(ReadOnlySpan<(Vector3 Size, Vector3 LocalOffset, float Mass)> parts, Vector3 position, Quaternion orientation, CollisionFilter? filter = null, bool continuousCollision = false)
```

Adds a dynamic multi-box compound body (e.g. tiered vehicle chassis + cab) with shifted inertia.

`continuousCollision` is described in [`PhysicsWorld.AddDynamicSphere`](/reference/smoke-physics/physicsworld/).

### AddDynamicSphere(float, Vector3, float, CollisionFilter?, bool)

```csharp
public PhysicsBodyId AddDynamicSphere(float radius, Vector3 position, float mass, CollisionFilter? filter = null, bool continuousCollision = false)
```

Adds a dynamic sphere at rest.

Set `continuousCollision` for small or fast bodies that must not cross thin geometry within one step. It costs extra only near other colliders and during fast impacts. It does not cover a body moved by [`PhysicsWorld.SetBodyPose`](/reference/smoke-physics/physicsworld/), a second surface hit within the same step, or the swing of a long or compound body that hits at an angle. Against a static mesh, keep the displacement per step below about 7 meters.

### AddDynamicCapsule(float, float, Vector3, float, CollisionFilter?, bool)

```csharp
public PhysicsBodyId AddDynamicCapsule(float radius, float cylinderLength, Vector3 position, float mass, CollisionFilter? filter = null, bool continuousCollision = false)
```

Adds a dynamic upright capsule at rest.

`continuousCollision` is described in [`PhysicsWorld.AddDynamicSphere`](/reference/smoke-physics/physicsworld/).

### AddDynamicCapsule(float, float, Vector3, Quaternion, float, CollisionFilter?, bool)

```csharp
public PhysicsBodyId AddDynamicCapsule(float radius, float cylinderLength, Vector3 position, Quaternion orientation, float mass, CollisionFilter? filter = null, bool continuousCollision = false)
```

Adds an oriented dynamic capsule at rest.

`continuousCollision` is described in [`PhysicsWorld.AddDynamicSphere`](/reference/smoke-physics/physicsworld/).

### GetBodyState(PhysicsBodyId)

```csharp
public PhysicsBodyState GetBodyState(PhysicsBodyId body)
```

Returns the current pose and velocity of a body. Throws if the body was removed.

### IsBodyValid(PhysicsBodyId)

```csharp
public bool IsBodyValid(PhysicsBodyId body)
```

Returns whether the specified body handle is currently live in this world.

### IsBodyKinematic(PhysicsBodyId)

```csharp
public bool IsBodyKinematic(PhysicsBodyId body)
```

Returns whether the specified body is currently kinematic.

### IsBodyAwake(PhysicsBodyId)

```csharp
public bool IsBodyAwake(PhysicsBodyId body)
```

Returns whether the specified body is currently awake in the simulation.

### GetBodyMass(PhysicsBodyId)

```csharp
public float GetBodyMass(PhysicsBodyId body)
```

Returns the mass in kilograms of a dynamic body, or `PositiveInfinity` if kinematic.

### WakeBody(PhysicsBodyId)

```csharp
public void WakeBody(PhysicsBodyId body)
```

Wakes a dynamic body if it is sleeping.

### PutBodyToSleep(PhysicsBodyId)

```csharp
public void PutBodyToSleep(PhysicsBodyId body)
```

Zeroes velocity and puts a dynamic body to sleep without changing its pose or inertia.

### SetDynamicBodyFrozen(PhysicsBodyId, bool)

```csharp
public void SetDynamicBodyFrozen(PhysicsBodyId body, bool frozen)
```

Freezes a dynamic body into a kinematic body with zero velocity (e.g. when its terrain chunk unloads) or restores its dynamic inertia when physics residency returns.

### DriveKinematicBody(PhysicsBodyId, Vector3, Quaternion, float)

```csharp
public void DriveKinematicBody(PhysicsBodyId body, Vector3 targetPosition, Quaternion targetOrientation, float deltaSeconds)
```

Sets a kinematic body's linear and angular velocities so the next fixed step of `deltaSeconds` integrates it cleanly onto `targetPosition` and `targetOrientation` while preserving solver velocity coupling with connected dynamic bodies.

### SetBodyPose(PhysicsBodyId, Vector3, Quaternion, bool)

```csharp
public void SetBodyPose(PhysicsBodyId body, Vector3 position, Quaternion orientation, bool resetVelocity = false)
```

Repositions a dynamic body and optionally clears its linear and angular velocities.

### ApplyLinearImpulse(PhysicsBodyId, Vector3)

```csharp
public void ApplyLinearImpulse(PhysicsBodyId body, Vector3 impulse)
```

Wakes a dynamic body and applies a linear impulse through its center of mass.

### ApplyImpulseAtPoint(PhysicsBodyId, Vector3, Vector3)

```csharp
public void ApplyImpulseAtPoint(PhysicsBodyId body, Vector3 impulse, Vector3 worldPoint)
```

Wakes a dynamic body and applies a world-space impulse at `worldPoint`.

### ApplyAngularImpulse(PhysicsBodyId, Vector3)

```csharp
public void ApplyAngularImpulse(PhysicsBodyId body, Vector3 angularImpulse)
```

Wakes a dynamic body and applies an angular impulse.

### TryApplyLinearImpulse(PhysicsBodyId, Vector3)

```csharp
public bool TryApplyLinearImpulse(PhysicsBodyId body, Vector3 impulse)
```

Attempts to apply a linear impulse through the body's center of mass. Returns `false` without mutating physics state when the world is disposed, the handle is invalid/stale, the body is kinematic, or the impulse is zero or non-finite.

### TryApplyImpulseAtPoint(PhysicsBodyId, Vector3, Vector3)

```csharp
public bool TryApplyImpulseAtPoint(PhysicsBodyId body, Vector3 impulse, Vector3 worldPoint)
```

Attempts to apply a world-space impulse at `worldPoint`, producing the corresponding linear and angular velocity change via the native solver. Returns `false` without mutating physics state on invalid inputs, zero impulse, kinematic bodies, or stale handles.

### TryApplyAngularImpulse(PhysicsBodyId, Vector3)

```csharp
public bool TryApplyAngularImpulse(PhysicsBodyId body, Vector3 angularImpulse)
```

Attempts to apply an angular impulse to a dynamic body. Returns `false` without mutating physics state on invalid inputs, zero impulse, kinematic bodies, or stale handles.

### SetLinearVelocity(PhysicsBodyId, Vector3)

```csharp
public void SetLinearVelocity(PhysicsBodyId body, Vector3 velocity)
```

Wakes a dynamic body and sets its linear velocity.

### SetBodyVelocity(PhysicsBodyId, Vector3, Vector3)

```csharp
public void SetBodyVelocity(PhysicsBodyId body, Vector3 linear, Vector3 angular)
```

Replaces the velocity of a body and wakes it.

- `body`: A live body in this world.
- `linear`: Linear velocity in meters per second.
- `angular`: Angular velocity in radians per second around each world axis.

### RemoveBody(PhysicsBodyId)

```csharp
public void RemoveBody(PhysicsBodyId body)
```

Removes a body and invalidates its identifier.

### AcquireStepController()

```csharp
public PhysicsWorld.PhysicsStepController AcquireStepController()
```

Reserves integration for a single driver until it releases control. Use on the world's simulation thread.

### Step(float)

```csharp
public void Step(float deltaSeconds)
```

Advances the simulation by one step. Call it once per fixed update, after stepping character controllers.

- `deltaSeconds`: The step in seconds. Must be finite and positive. Keep it constant for stable results.
- Throws `InvalidOperationException`: A step controller from [`PhysicsWorld.AcquireStepController`](/reference/smoke-physics/physicsworld/) is active.

### FillTriggerEvents(Span&lt;TriggerOverlapEvent>)

```csharp
public int FillTriggerEvents(Span<TriggerOverlapEvent> destination)
```

Copies volumetric trigger overlaps recorded during the most recent [`PhysicsWorld.Step`](/reference/smoke-physics/physicsworld/) into `destination` without allocating heap memory. Sleeping bodies skip the narrow phase, so a body that was overlapping a trigger and is asleep keeps its overlap until it wakes, leaves or is removed.

### RaycastBatch(ReadOnlySpan&lt;RayInput>, Span&lt;PhysicsRayHit>, Span&lt;bool>)

```csharp
public int RaycastBatch(ReadOnlySpan<PhysicsWorld.RayInput> rays, Span<PhysicsRayHit> hits, Span<bool> hitMask)
```

Casts a batch of rays against the world BVH with zero managed allocations, writing each hit and validity flag into caller-supplied spans and returning the number of rays that hit. Uses persistent [`PhysicsWorld.JobCoordinator`](/reference/smoke-physics/physicsworld/) workers for large batches while preserving deterministic closest-hit results.

### Raycast(Vector3, Vector3, float, out PhysicsRayHit)

```csharp
public bool Raycast(Vector3 origin, Vector3 direction, float maxDistance, out PhysicsRayHit hit)
```

Finds the closest static or dynamic collider within the given world-space distance (excludes character proxies and triggers).

### Raycast(Vector3, Vector3, float, CollisionLayer, out PhysicsRayHit)

```csharp
public bool Raycast(Vector3 origin, Vector3 direction, float maxDistance, CollisionLayer layerMask, out PhysicsRayHit hit)
```

Finds the closest collider matching `layerMask` within `maxDistance`. Include [`CollisionLayer.Character`](/reference/smoke-physics/collisionlayer/) to hit kinematic character proxies (e.g., combat/targeting rays).

### Raycast(Vector3, Vector3, float, CollisionLayer, CharacterController?, out PhysicsRayHit)

```csharp
public bool Raycast(Vector3 origin, Vector3 direction, float maxDistance, CollisionLayer layerMask, CharacterController? ignoredCharacter, out PhysicsRayHit hit)
```

Finds the closest matching collider, omitting the specified character's proxy.

### Raycast(Vector3, Vector3, float, CollisionLayer, CharacterController?, ReadOnlySpan&lt;CharacterController?>, out PhysicsRayHit)

```csharp
public bool Raycast(Vector3 origin, Vector3 direction, float maxDistance, CollisionLayer layerMask, CharacterController? ignoredCharacter, ReadOnlySpan<CharacterController?> ignoredCharacters, out PhysicsRayHit hit)
```

Finds the closest matching collider, omitting the specified character proxies during candidate selection.

### Raycast(Vector3, Vector3, float, CollisionLayer, PhysicsBodyId, out PhysicsRayHit)

```csharp
public bool Raycast(Vector3 origin, Vector3 direction, float maxDistance, CollisionLayer layerMask, PhysicsBodyId ignoredBody, out PhysicsRayHit hit)
```

Finds the closest matching collider, omitting the specified dynamic body (e.g. for vehicle suspension rays).

### OverlapSphere(Vector3, float, CollisionLayer, Span&lt;PhysicsBodyId>)

```csharp
public int OverlapSphere(Vector3 center, float radius, CollisionLayer layerMask, Span<PhysicsBodyId> results)
```

Queries the broad phase for dynamic bodies whose bounds intersect a sphere centered at `center`. Returns the number of body IDs written to `results`.

### AddStaticMesh(ReadOnlySpan&lt;Vector3>, ReadOnlySpan&lt;uint>, Vector3, Quaternion, CollisionFilter?, uint)

```csharp
public PhysicsStaticId AddStaticMesh(ReadOnlySpan<Vector3> vertices, ReadOnlySpan<uint> indices, Vector3 position, Quaternion orientation, CollisionFilter? filter = null, uint surfaceTag = 0)
```

Adds a stationary triangle-mesh collider, for surfaces that boxes and heightmaps cannot represent.

- `vertices`: Positions relative to `position`, before rotation.
- `indices`: Three vertex indices per triangle.
- `position`: World position of the mesh origin.
- `orientation`: World orientation, a unit quaternion.
- `filter`: Defaults to [`CollisionFilter.DefaultStatic`](/reference/smoke-physics/collisionfilter/).
- `surfaceTag`: See [`PhysicsWorld.SetStaticSurfaceTag`](/reference/smoke-physics/physicsworld/). Zero leaves the collider untagged.
- Throws `ArgumentException`: A vertex is not finite, or no triangle has an area.

Triangles are one-sided and use the winding of engine render meshes: a face is solid on the side from which its vertices appear counter-clockwise, so its outward normal is `cross(b - a, c - a)`. Rays and bodies arriving from the other side pass through. The vertices and indices are copied. Degenerate triangles are dropped.

### SetStaticSurfaceTag(PhysicsStaticId, uint)

```csharp
public void SetStaticSurfaceTag(PhysicsStaticId staticId, uint surfaceTag)
```

Attaches a value to a static collider, reported as [`PhysicsRayHit.SurfaceTag`](/reference/smoke-physics/physicsrayhit/) by rays and sphere sweeps that hit it. The game defines what values mean; zero is untagged.

A trigger has one value: this replaces the `userTag` it was added with.

### SweepSphere(Vector3, float, Vector3, CollisionLayer, out float)

```csharp
public bool SweepSphere(Vector3 center, float radius, Vector3 displacement, CollisionLayer layerMask, out float fraction)
```

Sweeps a sphere against the chosen layers, excluding triggers and kinematic proxies.

The fraction is zero for an initial overlap and one when the full displacement is clear.

### SweepSphere(Vector3, float, Vector3, CollisionLayer, PhysicsBodyId?, out float)

```csharp
public bool SweepSphere(Vector3 center, float radius, Vector3 displacement, CollisionLayer layerMask, PhysicsBodyId? ignoredBody, out float fraction)
```

Sweeps a sphere against the chosen layers, optionally ignoring a dynamic body (e.g. the approached vehicle).

### SweepSphere(Vector3, float, Vector3, CollisionLayer, CharacterController?, out PhysicsRayHit)

```csharp
public bool SweepSphere(Vector3 center, float radius, Vector3 displacement, CollisionLayer layerMask, CharacterController? ignoredCharacter, out PhysicsRayHit hit)
```

Sweeps a sphere of `radius` from `center` along `displacement` against colliders matching `layerMask`, omitting `ignoredCharacter`. Reports sphere-center travel distance in [`PhysicsRayHit.Distance`](/reference/smoke-physics/physicsrayhit/), surface contact position in [`PhysicsRayHit.Position`](/reference/smoke-physics/physicsrayhit/), and outward surface normal in [`PhysicsRayHit.Normal`](/reference/smoke-physics/physicsrayhit/).

### CheckCapsuleOverlap(Vector3, float, float, CollisionLayer, bool, CharacterController?, PhysicsBodyId?)

```csharp
public bool CheckCapsuleOverlap(Vector3 center, float radius, float halfLength, CollisionLayer layerMask = CollisionLayer.All, bool ignoreTriggers = true, CharacterController? ignoredCharacter = null, PhysicsBodyId? ignoredBody = null)
```

Checks whether a vertical capsule overlaps any collider matching `layerMask`. Does not mutate physics state or teleport any body.

### CheckCapsuleOverlap(Vector3, float, float, CollisionLayer, bool, CharacterController?, PhysicsBodyId?, uint)

```csharp
public bool CheckCapsuleOverlap(Vector3 center, float radius, float halfLength, CollisionLayer layerMask, bool ignoreTriggers, CharacterController? ignoredCharacter, PhysicsBodyId? ignoredBody, uint ignoredNonCollidingGroup)
```

Checks whether a vertical capsule overlaps any collider matching `layerMask`, optionally excluding all colliders belonging to `ignoredNonCollidingGroup` (for example, a character's own ragdoll).

### CheckBoxOverlap(Vector3, Vector3, Quaternion, CollisionLayer, bool, CharacterController?, PhysicsBodyId?)

```csharp
public bool CheckBoxOverlap(Vector3 center, Vector3 halfExtents, Quaternion orientation, CollisionLayer layerMask = CollisionLayer.All, bool ignoreTriggers = true, CharacterController? ignoredCharacter = null, PhysicsBodyId? ignoredBody = null)
```

Checks whether an oriented box overlaps any collider matching `layerMask`.

### CheckSphereOverlap(Vector3, float, CollisionLayer, bool, CharacterController?, PhysicsBodyId?)

```csharp
public bool CheckSphereOverlap(Vector3 center, float radius, CollisionLayer layerMask = CollisionLayer.All, bool ignoreTriggers = true, CharacterController? ignoredCharacter = null, PhysicsBodyId? ignoredBody = null)
```

Checks whether a sphere overlaps any collider matching `layerMask`.

Signatures without a description:

```csharp
public void Dispose()
protected ~PhysicsWorld()
```

## Related types

[`JobCoordinator`](/reference/smoke-core/jobcoordinator/), [`CharacterController`](/reference/smoke-physics/charactercontroller/), [`CharacterRecoverySpaceQuery`](/reference/smoke-physics/characterrecoveryspacequery/), [`CharacterRecoverySpaceResult`](/reference/smoke-physics/characterrecoveryspaceresult/), [`CollisionFilter`](/reference/smoke-physics/collisionfilter/), [`CollisionLayer`](/reference/smoke-physics/collisionlayer/), [`CookedCollisionShape`](/reference/smoke-physics/cookedcollisionshape/), [`IColliderGeometryVisitor`](/reference/smoke-physics/icollidergeometryvisitor/), [`ICollisionQueries`](/reference/smoke-physics/icollisionqueries/), [`IContactVisitor`](/reference/smoke-physics/icontactvisitor/), [`IFilteredRaycastSource`](/reference/smoke-physics/ifilteredraycastsource/), [`IPhysicsReadView`](/reference/smoke-physics/iphysicsreadview/), [`IRaycastSource`](/reference/smoke-physics/iraycastsource/), [`ISphereSweepSource`](/reference/smoke-physics/ispheresweepsource/), [`JointServoSettings`](/reference/smoke-physics/jointservosettings/), [`JointSpringSettings`](/reference/smoke-physics/jointspringsettings/), [`PhysicsAllocationTracker`](/reference/smoke-physics/physicsallocationtracker/), [`PhysicsBodyId`](/reference/smoke-physics/physicsbodyid/), [`PhysicsBodyInfo`](/reference/smoke-physics/physicsbodyinfo/), [`PhysicsBodyState`](/reference/smoke-physics/physicsbodystate/), [`PhysicsConstraintId`](/reference/smoke-physics/physicsconstraintid/), [`PhysicsRayHit`](/reference/smoke-physics/physicsrayhit/), [`PhysicsShapeId`](/reference/smoke-physics/physicsshapeid/), [`PhysicsStaticId`](/reference/smoke-physics/physicsstaticid/), [`PhysicsWorld.PhysicsStepController`](/reference/smoke-physics/physicsworld-physicsstepcontroller/), [`PhysicsWorld.RayInput`](/reference/smoke-physics/physicsworld-rayinput/), [`StaticBoxSpec`](/reference/smoke-physics/staticboxspec/), [`TriggerOverlapEvent`](/reference/smoke-physics/triggeroverlapevent/), [`TriggerZoneKind`](/reference/smoke-physics/triggerzonekind/), [`WorldHeightmapDescriptor`](/reference/smoke-physics/worldheightmapdescriptor/)
