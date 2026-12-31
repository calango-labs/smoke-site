---
title: "FootRoll"
description: "A foot rolled about the ball of its sole: the contact point stays where it is while the heel lifts, the foot yaws and rolls, and the toes stay flat on whatever they stand on."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/FootRoll.cs)

A foot rolled about the ball of its sole: the contact point stays where it is while the heel lifts, the foot yaws and rolls, and the toes stay flat on whatever they stand on. Walking on tiptoe, pushing off and stepping up all plant the ball and move the ankle around it, which is how a leg reaches a target a flat foot could not.

```csharp
public static class FootRoll
```

## Methods

### Rotation(float, float, float)

```csharp
public static Quaternion Rotation(float heelOffRadians, float rollRadians, float yawRadians)
```

The rotation of a foot turned about its ball: heel lifted by `heelOffRadians`, then rolled, then yawed.

- `heelOffRadians`: Heel lift about the foot's lateral axis (model X); positive raises the heel (the model faces -Z).
- `rollRadians`: Roll about the foot's long axis (model Z); positive tips the sole toward the model's left (-X).
- `yawRadians`: Turn about the vertical (model Y); positive turns the toes toward the model's left.

### Decompose(Quaternion, out float, out float, out float)

```csharp
public static void Decompose(Quaternion rotation, out float heelOffRadians, out float rollRadians, out float yawRadians)
```

The heel lift, roll and yaw whose [`FootRoll.Rotation`](/reference/smoke-animation/footroll/) is `rotation` (its inverse).

### Solve(Vector3, Vector3, Quaternion, Quaternion, Quaternion, out Vector3, out Quaternion)

```csharp
public static void Solve(Vector3 ball, Vector3 ankleToBallAtRest, Quaternion restFootRotation, Quaternion roll, Quaternion frame, out Vector3 ankle, out Quaternion footRotation)
```

Places the foot's ankle and rotation so the ball sits on `ball` with the foot turned by `roll` (see [`FootRoll.Rotation`](/reference/smoke-animation/footroll/)) in the frame `frame`.

- `ball`: Where the ball of the foot goes (the ball joint's position).
- `ankleToBallAtRest`: Ball joint minus ankle joint with the foot flat, in model space.
- `restFootRotation`: The foot joint's model rotation with the foot flat and pointing forward.
- `roll`: The foot's turn about its ball, in model axes ([`FootRoll.Rotation`](/reference/smoke-animation/footroll/)).
- `frame`: A rotation applied on top of `roll`, such as a leaning bike's frame.
- `ankle`: Where the ankle joint goes.
- `footRotation`: The foot joint's model rotation.

### FlatToeRotation(Quaternion, float, Quaternion)

```csharp
public static Quaternion FlatToeRotation(Quaternion restToeRotation, float yawRadians, Quaternion frame)
```

The toe joint's model rotation that keeps the toes flat on the ground while the foot is lifted off its heel: the foot's yaw and frame only, not its heel lift or roll.
