---
title: "CharacterController"
description: "A kinematic upright capsule that walks, steps, slides and falls through a PhysicsWorld."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/CharacterController.cs)

A kinematic upright capsule that walks, steps, slides and falls through a [`PhysicsWorld`](/reference/smoke-physics/physicsworld/).

```csharp
public sealed class CharacterController : IDisposable
```

Each [`CharacterController.Step`](/reference/smoke-physics/charactercontroller/) sweeps the capsule against the world's colliders and resolves the move. Opted-in controllers also have a kinematic contact proxy. Dispose the controller to remove that proxy. Step the controllers in a stable order, then the world, from one thread with fixed time steps.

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

[`CharacterControllerSettings`](/reference/smoke-physics/charactercontrollersettings/), [`CharacterInput`](/reference/smoke-physics/characterinput/), [`CharacterState`](/reference/smoke-physics/characterstate/), [`PhysicsWorld`](/reference/smoke-physics/physicsworld/)
