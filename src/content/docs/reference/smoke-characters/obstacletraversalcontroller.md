---
title: "ObstacleTraversalController"
description: "Allocation-free obstacle vault and ledge mantle controller supporting both authored vault markers and generic static-geometry raycast probes in IRaycastSource."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/ObstacleTraversalController.cs)

Allocation-free obstacle vault and ledge mantle controller supporting both authored vault markers and generic static-geometry raycast probes in [`IRaycastSource`](/reference/smoke-physics/iraycastsource/).

```csharp
public struct ObstacleTraversalController
```

## Properties

```csharp
public readonly bool IsActive { get; }
public readonly VaultKind Kind { get; }
public readonly float Progress { get; }
public readonly float DurationSeconds { get; }
public readonly Vector3 Start { get; }
public readonly Vector3 Apex { get; }
public readonly Vector3 End { get; }
public readonly float HeadingYaw { get; }
public readonly float ObstacleHeight { get; }
public readonly float TopY { get; }
public readonly bool DropsToFarSide { get; }
public readonly Vector2 WallFaceXZ { get; }
public readonly Vector2 TopEdgeXZ { get; }
```

## Methods

### TryBeginAuthoredVault(Vector3, Vector3, Vector3, Vector2, float, float, float, float)

```csharp
public bool TryBeginAuthoredVault(Vector3 feet, Vector3 forward, Vector3 vaultCenter, Vector2 vaultNormal, float vaultDepth, float vaultHeight, float landingGroundY, float speedScale = 1)
```

Attempts to start a vault across an authored fence/barrier centered at `vaultCenter`.

### TryBeginPhysicsTraversal(Vector3, Vector3, IPhysicsReadView, float, float, float, out VaultKind)

```csharp
public bool TryBeginPhysicsTraversal(Vector3 feet, Vector3 forward, IPhysicsReadView physics, float capsuleRadius, float capsuleHeight, float speedScale, out VaultKind kind)
```

Probes static physics colliders ahead of the player to initiate either a clean vault over a low barrier or a climbable ledge mantle onto an elevated surface.

### MoveCharacter(CharacterController, float)

```csharp
public Vector3 MoveCharacter(CharacterController character, float deltaSeconds)
```

Advances the traversal, sweeping the capsule along the trajectory.

### Step(float, out Vector3)

```csharp
public bool Step(float deltaSeconds, out Vector3 position)
```

Advances the active vault or mantle curve and outputs the target feet position.

### Cancel()

```csharp
public void Cancel()
```

Aborts an active traversal immediately.

### EvaluateWorldContacts(Vector3)

```csharp
public readonly VaultWorldContacts EvaluateWorldContacts(Vector3 currentFeet)
```

Computes deterministic world-space hand lip contacts and minimum foot clearance height for Two-Bone IK refinement during an active vault or mantle.

### TryFindCrestSupport(IRaycastSource, Vector3, float, out PhysicsRayHit)

```csharp
public static bool TryFindCrestSupport(IRaycastSource world, Vector3 foot, float crestY, out PhysicsRayHit hit)
```

Finds support under an animated foot on the obstacle's crest.

## Related types

[`VaultKind`](/reference/smoke-characters/vaultkind/), [`VaultWorldContacts`](/reference/smoke-characters/vaultworldcontacts/), [`CharacterController`](/reference/smoke-physics/charactercontroller/), [`IPhysicsReadView`](/reference/smoke-physics/iphysicsreadview/), [`IRaycastSource`](/reference/smoke-physics/iraycastsource/), [`PhysicsRayHit`](/reference/smoke-physics/physicsrayhit/)
