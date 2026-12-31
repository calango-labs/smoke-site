---
title: "PhysicalRecoveryCoordinator"
description: "Opt-in, allocation-free coordinator for safe handoff of movement authority between an ArticulatedBodyRig and a CharacterController."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/PhysicalRecoveryCoordinator.cs)

Opt-in, allocation-free coordinator for safe handoff of movement authority between an [`ArticulatedBodyRig`](/reference/smoke-physics/articulatedbodyrig/) and a [`CharacterController`](/reference/smoke-physics/charactercontroller/). Leaves all gameplay decisions (when to fall, when to recover, which clip to play) to the consumer while ensuring invalid spaces never teleport or prematurely re-enable the controller.

```csharp
public sealed class PhysicalRecoveryCoordinator
```

## Constructors

```csharp
public PhysicalRecoveryCoordinator()
```

## Properties

### RecoveryBlendProgress

```csharp
public float RecoveryBlendProgress { get; }
```

Normalized recovery progress in \[0, 1\] while [`PhysicalRecoveryCoordinator.Phase`](/reference/smoke-characters/physicalrecoverycoordinator/) is [`PhysicalRecoveryPhase.RecoveringToAnimation`](/reference/smoke-characters/physicalrecoveryphase/).

Signatures without a description:

```csharp
public PhysicalRecoveryPhase Phase { get; }
```

## Methods

### EnterPhysicalControl(CharacterController?)

```csharp
public void EnterPhysicalControl(CharacterController? controller)
```

Transfers movement authority to physics and disables `controller`'s kinematic contact proxy so the inactive movement capsule cannot block projectiles, characters, or ragdoll bodies.

### TryPrepareRecovery(PhysicsWorld, ArticulatedBodyRig, int, Vector3, Vector3, Vector3, CharacterController, out PhysicalRecoveryPlan, ReadOnlySpan&lt;Vector3>, Vector3?, float, float)

```csharp
public static bool TryPrepareRecovery(PhysicsWorld world, ArticulatedBodyRig rig, int referenceBodyIndex, Vector3 localForwardAxis, Vector3 localUpAxis, Vector3 worldUp, CharacterController controller, out PhysicalRecoveryPlan plan, ReadOnlySpan<Vector3> candidateOffsets = default, Vector3? fallbackPlanarForward = null, float groundProbeUpMeters = 0.45, float groundProbeDownMeters = 1.25)
```

Evaluates the rig's geometric orientation and validates spatial clearance for `controller` at the reference body's location (plus optional consumer-supplied candidate offsets). Does not mutate physics state or move `controller`.

### TryCommitRecoveryStart(CharacterController, in PhysicalRecoveryPlan, float)

```csharp
public bool TryCommitRecoveryStart(CharacterController controller, in PhysicalRecoveryPlan plan, float blendDurationSeconds)
```

Commits a previously validated [`PhysicalRecoveryPlan`](/reference/smoke-characters/physicalrecoveryplan/): repositions `controller` to [`PhysicalRecoveryPlan.ResolvedFeetPosition`](/reference/smoke-characters/physicalrecoveryplan/), re-enables its contact proxy, and begins the recovery blend window. Refuses invalid plans without mutating state.

### StepRecovery(float)

```csharp
public bool StepRecovery(float deltaSeconds)
```

Advances the recovery transition timer. Returns `true` once recovery has completed.

### CancelRecoveryToPhysics(CharacterController?)

```csharp
public void CancelRecoveryToPhysics(CharacterController? controller)
```

Cancels an in-progress recovery and cleanly returns movement authority to physics.

### Reset()

```csharp
public void Reset()
```

Resets coordinator state to animated control.

## Related types

[`PhysicalRecoveryPhase`](/reference/smoke-characters/physicalrecoveryphase/), [`PhysicalRecoveryPlan`](/reference/smoke-characters/physicalrecoveryplan/), [`ArticulatedBodyRig`](/reference/smoke-physics/articulatedbodyrig/), [`CharacterController`](/reference/smoke-physics/charactercontroller/), [`PhysicsWorld`](/reference/smoke-physics/physicsworld/)
