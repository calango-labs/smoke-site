---
title: "ChaseFollowTarget"
description: "Where the chase camera should swing this frame."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Camera`](/reference/smoke-camera/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Camera/VehicleChaseCamera.cs)

Where the chase camera should swing this frame.

```csharp
public readonly struct ChaseFollowTarget : IEquatable<ChaseFollowTarget>
```

## Constructors

### ChaseFollowTarget(bool, float, float)

```csharp
public ChaseFollowTarget(bool Follow, float TargetYaw, float SmoothSeconds)
```

Where the chase camera should swing this frame.

- `Follow`: Whether the camera swings at all; it holds still while the vehicle creeps or the player looks around.
- `TargetYaw`: Camera yaw to swing toward (radians).
- `SmoothSeconds`: Swing smoothing time.

## Properties

### Follow

```csharp
public bool Follow { get; init; }
```

Whether the camera swings at all; it holds still while the vehicle creeps or the player looks around.

### TargetYaw

```csharp
public float TargetYaw { get; init; }
```

Camera yaw to swing toward (radians).

### SmoothSeconds

```csharp
public float SmoothSeconds { get; init; }
```

Swing smoothing time.

## Operators

```csharp
public static bool operator !=(ChaseFollowTarget left, ChaseFollowTarget right)
public static bool operator ==(ChaseFollowTarget left, ChaseFollowTarget right)
```
