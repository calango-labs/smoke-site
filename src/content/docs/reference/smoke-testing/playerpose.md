---
title: "PlayerPose"
description: "Where the player is, as a person looking at the screen would know it."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](/source/src/Smoke.Testing/ScriptedPlayerControls.cs)

Where the player is, as a person looking at the screen would know it.

```csharp
public readonly struct PlayerPose : IEquatable<PlayerPose>
```

## Constructors

### PlayerPose(Vector3, Vector3, float)

```csharp
public PlayerPose(Vector3 Position, Vector3 Forward, float Speed = 0)
```

Where the player is, as a person looking at the screen would know it.

- `Position`: Centre of the body on the ground.
- `Forward`: Direction the body or vehicle faces. Its length and height do not matter.
- `Speed`: Speed along `Forward` in metres per second, negative in reverse. Only driving reads it.

## Properties

### Position

```csharp
public Vector3 Position { get; init; }
```

Centre of the body on the ground.

### Forward

```csharp
public Vector3 Forward { get; init; }
```

Direction the body or vehicle faces. Its length and height do not matter.

### Speed

```csharp
public float Speed { get; init; }
```

Speed along `Forward` in metres per second, negative in reverse. Only driving reads it.

## Operators

```csharp
public static bool operator !=(PlayerPose left, PlayerPose right)
public static bool operator ==(PlayerPose left, PlayerPose right)
```
