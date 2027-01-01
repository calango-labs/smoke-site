---
title: "CharacterController"
description: "A kinematic upright capsule that walks, steps, slides and falls through a PhysicsWorld."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/CharacterController.cs)

A kinematic upright capsule that walks, steps, slides and falls through a [`PhysicsWorld`](/reference/smoke-physics/physicsworld/).

```csharp
public sealed class CharacterController : IDisposable
```

Each [`CharacterController.Step`](/reference/smoke-physics/charactercontroller/) sweeps the capsule against the world's colliders and resolves the move. Opted-in controllers also have a kinematic contact proxy. Dispose the controller to remove that proxy. Step the controllers in a stable order, then the world, from one thread with fixed time steps.

A grounded character follows the kinematic body it stands on. In each fixed step call [`PhysicsWorld.DriveKinematicBody`](/reference/smoke-physics/physicsworld/) for the platforms, then [`CharacterController.Step`](/reference/smoke-physics/charactercontroller/) for the characters, then [`PhysicsWorld.Step`](/reference/smoke-physics/physicsworld/). A character then resolves its own move against the current platform pose and travels with the motion the platform is about to make, so both arrive together. Differences between the predicted and the actual pose are corrected on the next step and never accumulate. If the world steps before the characters, they lead a moving platform by one step of its motion. If the characters step before the platforms are driven, they use the previous velocity and are off by its change over one step. Moving a platform with [`PhysicsWorld.SetBodyPose`](/reference/smoke-physics/physicsworld/) also carries the character, unless it jumps farther than the character's height, but such a move gives no velocity to inherit.

The carried motion is swept: geometry in the way stops the character while the platform moves on. A kinematic body that clears the way during the same step, such as the next slab of a lift or the wall of a cabin, does not. Neither does another character carried along, in whatever order they step. Between [`CharacterController.Step`](/reference/smoke-physics/charactercontroller/) and [`PhysicsWorld.Step`](/reference/smoke-physics/physicsworld/), queries find a carried character's contact proxy where the platform still is. Dynamic bodies support a character without carrying it. Facing is never changed, see [`CharacterController.SupportYawDelta`](/reference/smoke-physics/charactercontroller/). On a tilting platform the feet follow the surface and the capsule stays upright, until the slope limit makes it slide.

A character that jumps or walks off keeps the full velocity of the contact point, including its rotation and both vertical directions, so a jump has the same height relative to a lift going up or down. The horizontal part lasts until landing or until a wall stops it, and the requested horizontal velocity adds to it. A platform that drops by more than [`CharacterControllerSettings.GroundSnapDistance`](/reference/smoke-physics/charactercontrollersettings/) plus one step of gravity in one step leaves the character airborne with the velocity it had before that step.

## Constructors

### CharacterController(PhysicsWorld, CharacterControllerSettings, Vector3)

```csharp
public CharacterController(PhysicsWorld world, CharacterControllerSettings settings, Vector3 feetPosition)
```

- `world`: The world to collide with. The controller uses the Y component of its gravity.
- `settings`: Validated shape and limits. The controller keeps its own reference.
- `feetPosition`: The initial bottom of the capsule.

## Properties

### Settings

```csharp
public CharacterControllerSettings Settings { get; }
```

The settings given at creation.

### Height

```csharp
public float Height { get; }
```

Current capsule height in meters. Settings retains the initial height.

### State

```csharp
public CharacterState State { get; }
```

The feet position, velocity and ground contact after the last step or teleport.

### SupportBody

```csharp
public PhysicsBodyId? SupportBody { get; }
```

The kinematic body that carried the character in the last step, or null when none did.

### SupportVelocity

```csharp
public Vector3 SupportVelocity { get; }
```

The velocity of [`CharacterController.SupportBody`](/reference/smoke-physics/charactercontroller/) at the character's feet during the last step, or zero.

Subtract it from [`CharacterState.Velocity`](/reference/smoke-physics/characterstate/) to get the motion relative to the platform.

### SupportYawDelta

```csharp
public float SupportYawDelta { get; }
```

How far [`CharacterController.SupportBody`](/reference/smoke-physics/charactercontroller/) turned around +Y in the last step, in radians.

Add it to the character's facing or the camera's yaw to turn them with the platform. The controller applies it to neither.

### IsCrushed

```csharp
public bool IsCrushed { get; }
```

Whether the last step found the character squeezed between [`CharacterController.SupportBody`](/reference/smoke-physics/charactercontroller/) and other geometry.

The character is held in place, grounded, while the platform moves through it. It can walk out but not jump, and stands on the platform again once there is room. The game decides whether to hurt it or stop the platform.

## Methods

### TrySetHeight(float)

```csharp
public bool TrySetHeight(float height)
```

Changes total height at fixed feet. A blocked expansion leaves the capsule unchanged.

### SetContactProxyEnabled(bool)

```csharp
public void SetContactProxyEnabled(bool enabled)
```

Enables or disables collisions on the character's kinematic contact proxy (e.g. while seated in a vehicle).

### TryGetPathObstacle(Vector3, Vector3, out (Vector3 Min, Vector3 Max))

```csharp
public bool TryGetPathObstacle(Vector3 fromFeet, Vector3 toFeet, out (Vector3 Min, Vector3 Max) bounds)
```

Probes a capsule displacement against scenery and dynamic bodies, omitting other characters.

### TryMoveAlong(Vector3, float)

```csharp
public bool TryMoveAlong(Vector3 feet, float deltaSeconds)
```

Moves the capsule along a scripted action if its full displacement is clear.

### Teleport(Vector3)

```csharp
public void Teleport(Vector3 feetPosition)
```

Places the feet without collision checks and clears velocity and ground contact.

### Step(in CharacterInput, float)

```csharp
public CharacterState Step(in CharacterInput input, float deltaSeconds)
```

Moves the character for one fixed step and returns its resolved state.

### StepFree(Vector3, float)

```csharp
public CharacterState StepFree(Vector3 desiredVelocity, float deltaSeconds)
```

Sweeps a caller-controlled 3D velocity without gravity, stepping or ground snapping.

Signatures without a description:

```csharp
public void Dispose()
```

## Related types

[`CharacterControllerSettings`](/reference/smoke-physics/charactercontrollersettings/), [`CharacterInput`](/reference/smoke-physics/characterinput/), [`CharacterState`](/reference/smoke-physics/characterstate/), [`PhysicsBodyId`](/reference/smoke-physics/physicsbodyid/), [`PhysicsWorld`](/reference/smoke-physics/physicsworld/)
