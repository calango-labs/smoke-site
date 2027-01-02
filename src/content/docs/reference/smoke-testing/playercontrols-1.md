---
title: "PlayerControls<TGame>"
description: "What a ScriptedPlayer<TGame> needs from the game: where the player is, what is around, and the size of the body."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](/source/src/Smoke.Testing/ScriptedPlayerControls.cs)

What a [`ScriptedPlayer<TGame>`](/reference/smoke-testing/scriptedplayer-1/) needs from the game: where the player is, what is around, and the size of the body.

```csharp
public abstract record PlayerControls<TGame> : IEquatable<PlayerControls<TGame>> where TGame : Game
```

## Constructors

```csharp
[SetsRequiredMembers]
protected PlayerControls(PlayerControls<TGame> original)
protected PlayerControls()
```

## Properties

### Pose

```csharp
public required Func<TGame, PlayerPose> Pose { get; init; }
```

Reads the pose of the walker or the vehicle.

### Physics

```csharp
public Func<TGame, PhysicsWorld>? Physics { get; init; }
```

The collision world to look for obstacles in. The player's own moving body is recognised by its place and ignored.

### Obstacles

```csharp
public Action<TGame, List<PlayerObstacle>>? Obstacles { get; init; }
```

Adds obstacles that [`PlayerControls.Physics`](/reference/smoke-testing/playercontrols-1/) does not contain.

### StepHeight

```csharp
public float StepHeight { get; init; }
```

Obstacles that end below this height above the ground are stepped or driven over.

### Height

```csharp
public float Height { get; init; }
```

Obstacles that start above this height are passed under.

### MaxWaitSeconds

```csharp
public float MaxWaitSeconds { get; init; }
```

How long the player waits for something that moves to clear the way.

Signatures without a description:

```csharp
protected virtual Type EqualityContract { get; }
```

## Operators

```csharp
public static bool operator !=(PlayerControls<TGame>? left, PlayerControls<TGame>? right)
public static bool operator ==(PlayerControls<TGame>? left, PlayerControls<TGame>? right)
```

## Related types

[`PhysicsWorld`](/reference/smoke-physics/physicsworld/), [`PlayerObstacle`](/reference/smoke-testing/playerobstacle/), [`PlayerPose`](/reference/smoke-testing/playerpose/)
