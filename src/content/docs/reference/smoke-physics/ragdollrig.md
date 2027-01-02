---
title: "RagdollRig"
description: "Articulated 11-bone humanoid active ragdoll built on BepuPhysics constraints and angular servos."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/RagdollRig.cs)

Articulated 11-bone humanoid active ragdoll built on BepuPhysics constraints and angular servos. Supports zero-allocation target-pose tracking, localized hit weakening, stumble-to-death fade, falling brace reflexes, and settled orientation classification.

```csharp
public sealed class RagdollRig : IDisposable
```

## Constructors

### RagdollRig(PhysicsWorld, uint)

```csharp
public RagdollRig(PhysicsWorld world, uint collisionGroupId)
```

Preallocates a parked rig that owns no bodies or constraints until activated.

Signatures without a description:

```csharp
public RagdollRig(PhysicsWorld world, Vector3 rootPosition, Quaternion rootOrientation, uint collisionGroupId, ReadOnlySpan<RagdollBonePose> initialPose = default, uint absentBones = 0, RagdollShape? shape = null)
```

## Fields

```csharp
public const int BoneCount = 11
```

## Properties

### Shape

```csharp
public RagdollShape Shape { get; }
```

The proportions given to the last [`RagdollRig.Activate`](/reference/smoke-physics/ragdollrig/).

Signatures without a description:

```csharp
public uint CollisionGroupId { get; }
public Vector3 CenterOfMass { get; }
public float HorizontalComOffsetFromFeet { get; }
public bool IsBracingForImpact { get; }
public bool IsSettled { get; }
public RagdollLyingOrientation LyingOrientation { get; }
public RagdollLodTier ActiveLodTier { get; }
public bool IsInstantFallCutActive { get; }
public float CurrentMotorMultiplier { get; }
public bool IsStumblingToDeath { get; }
public bool IsIntact { get; }
public bool IsAwake { get; }
```

## Methods

### Reserve(PhysicsWorld, int)

```csharp
public static void Reserve(PhysicsWorld world, int rigCount)
```

Reserves the world bookkeeping needed when activating pooled rigs.

### Activate(Vector3, Quaternion, ReadOnlySpan&lt;RagdollBonePose>, uint, RagdollShape?)

```csharp
public void Activate(Vector3 rootPosition, Quaternion rootOrientation, ReadOnlySpan<RagdollBonePose> initialPose = default, uint absentBones = 0, RagdollShape? shape = null)
```

Adds the body to the world, in place of the one of an earlier activation.

- `rootPosition`: The point on the ground below the character.
- `rootOrientation`: The direction the character faces.
- `initialPose`: The pose of each part, from the animation. The body stands up when empty.
- `absentBones`: A bit per [`RagdollBone`](/reference/smoke-physics/ragdollbone/) that the character lost.
- `shape`: The proportions of the character. [`RagdollShape.Average`](/reference/smoke-physics/ragdollshape/) when null.

### RemoveBone(RagdollBone)

```csharp
public void RemoveBone(RagdollBone bone)
```

Removes all constraints attached to the segment before retiring its collider.

### GetBoneBodyId(RagdollBone)

```csharp
public PhysicsBodyId GetBoneBodyId(RagdollBone bone)
```

Gets the current [`PhysicsBodyId`](/reference/smoke-physics/physicsbodyid/) backing `bone`.

### GetBoneState(RagdollBone)

```csharp
public PhysicsBodyState GetBoneState(RagdollBone bone)
```

Gets the most recently observed or live state for `bone`.

### ReadBoneStates(Span&lt;PhysicsBodyState>)

```csharp
public void ReadBoneStates(Span<PhysicsBodyState> destination)
```

Copies all 11 bone states into `destination` without heap allocation.

### GetBoneHitWeakening(RagdollBone)

```csharp
public float GetBoneHitWeakening(RagdollBone bone)
```

Gets the local hit weakening factor in \[0, 1\] currently applied to `bone`.

### SetTargetPose(ReadOnlySpan&lt;Quaternion>, in RagdollMotorProfile)

```csharp
public void SetTargetPose(ReadOnlySpan<Quaternion> targetBoneWorldRotations, in RagdollMotorProfile profile)
```

Drives all 10 joint angular servos toward `targetBoneWorldRotations` with zero heap allocations.

### ApplyHitImpulse(RagdollBone, Vector3, Vector3, float, float)

```csharp
public void ApplyHitImpulse(RagdollBone bone, Vector3 impulse, Vector3 worldHitPoint, float stiffnessDrop = 0.75, float recoverySeconds = 0.45)
```

Applies a localized physical impulse at `worldHitPoint` and temporarily softens the struck bone's muscle.

### BeginStumbleToDeath(float)

```csharp
public void BeginStumbleToDeath(float fadeDurationSeconds = 0.65)
```

Starts a progressive motor fade from current strength down to limp over `fadeDurationSeconds`.

### StepReflexes(float)

```csharp
public void StepReflexes(float deltaSeconds)
```

Advances muscle recovery, death fade, falling brace detection, COM metrics, and settled classification.

### ResetToPose(Vector3, Quaternion)

```csharp
public void ResetToPose(Vector3 rootPosition, Quaternion rootOrientation)
```

Repositions all 11 bodies and resets reflex state so an existing rig instance can be reused from a pool.

### EvaluateLodTier(float)

```csharp
public static RagdollLodTier EvaluateLodTier(float cameraDistanceMeters)
```

Evaluates the target [`RagdollLodTier`](/reference/smoke-physics/ragdolllodtier/) from camera distance in metres.

### ApplyLodTier(RagdollLodTier)

```csharp
public void ApplyLodTier(RagdollLodTier tier)
```

Applies a physics LOD tier to this rig's joint servos with zero allocations.

### GetNonAdjacentCollisionMask(RagdollBone)

```csharp
public static ushort GetNonAdjacentCollisionMask(RagdollBone bone)
```

Returns a 16-bit self-collision bitmask with all 11 bone bits enabled except `bone` and its immediate parent/child bones in the skeleton.

### EvaluateCapturePoint(float, float, bool)

```csharp
public RagdollCapturePointState EvaluateCapturePoint(float maxStepReachMeters = 0.45, float payloadMassKg = 0, bool applyInstantFallCut = true)
```

Evaluates the Linear Inverted Pendulum (LIPM) Capture Point (XCoM) against support reach adjusted for payload mass. When stability margin drops below zero and `applyInstantFallCut` is true, leg/hip servos cut instantly.

### Deactivate()

```csharp
public void Deactivate()
```

Removes the rig from the world and retains its buffers for reuse.

Signatures without a description:

```csharp
public void Dispose()
```

## Related types

[`PhysicsBodyId`](/reference/smoke-physics/physicsbodyid/), [`PhysicsBodyState`](/reference/smoke-physics/physicsbodystate/), [`PhysicsWorld`](/reference/smoke-physics/physicsworld/), [`RagdollBone`](/reference/smoke-physics/ragdollbone/), [`RagdollBonePose`](/reference/smoke-physics/ragdollbonepose/), [`RagdollCapturePointState`](/reference/smoke-physics/ragdollcapturepointstate/), [`RagdollLodTier`](/reference/smoke-physics/ragdolllodtier/), [`RagdollLyingOrientation`](/reference/smoke-physics/ragdolllyingorientation/), [`RagdollMotorProfile`](/reference/smoke-physics/ragdollmotorprofile/), [`RagdollShape`](/reference/smoke-physics/ragdollshape/)
