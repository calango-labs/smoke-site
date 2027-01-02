---
title: "PlayerObstacle"
description: "Something to go around that the collision world does not contain, or that deserves a name in the error."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](/source/src/Smoke.Testing/ScriptedPlayerControls.cs)

Something to go around that the collision world does not contain, or that deserves a name in the error.

```csharp
public readonly struct PlayerObstacle : IEquatable<PlayerObstacle>
```

## Constructors

### PlayerObstacle(string, Vector3, Vector3, float, Vector3)

```csharp
public PlayerObstacle(string Name, Vector3 Center, Vector3 HalfExtents, float Yaw = 0, Vector3 Velocity = default)
```

Something to go around that the collision world does not contain, or that deserves a name in the error.

- `Name`: Shown when the player cannot pass.
- `Center`: Centre of the box.
- `HalfExtents`: Half of the size on each axis.
- `Yaw`: Rotation around +Y in radians.
- `Velocity`: Movement in metres per second.

## Properties

### Name

```csharp
public string Name { get; init; }
```

Shown when the player cannot pass.

### Center

```csharp
public Vector3 Center { get; init; }
```

Centre of the box.

### HalfExtents

```csharp
public Vector3 HalfExtents { get; init; }
```

Half of the size on each axis.

### Yaw

```csharp
public float Yaw { get; init; }
```

Rotation around +Y in radians.

### Velocity

```csharp
public Vector3 Velocity { get; init; }
```

Movement in metres per second.

## Operators

```csharp
public static bool operator !=(PlayerObstacle left, PlayerObstacle right)
public static bool operator ==(PlayerObstacle left, PlayerObstacle right)
```
