---
title: "HumanoidLocomotionInput"
description: "Per-frame physics and input snapshot for HumanoidLocomotionStateMachine."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/HumanoidLocomotionStateMachine.cs)

Per-frame physics and input snapshot for [`HumanoidLocomotionStateMachine`](/reference/smoke-animation/humanoidlocomotionstatemachine/).

```csharp
public readonly struct HumanoidLocomotionInput : IEquatable<HumanoidLocomotionInput>
```

## Constructors

### HumanoidLocomotionInput(bool, float, float, bool, bool, bool, Vector2, float, float, float, bool, float)

```csharp
public HumanoidLocomotionInput(bool IsGrounded, float FeetY, float VerticalSpeed, bool IsMoving, bool IsSprinting, bool IsStrafing, Vector2 MoveInput, float CameraYaw, float DeltaSeconds, float GroundSpeed = -1, bool LandedFromTraversal = false, float StrafeWalkInputThreshold = 0.6)
```

Per-frame physics and input snapshot for [`HumanoidLocomotionStateMachine`](/reference/smoke-animation/humanoidlocomotionstatemachine/).

Signatures without a description:

```csharp
public HumanoidLocomotionInput(bool IsGrounded, float FeetY, float VerticalSpeed, bool IsMoving, bool IsSprinting, bool IsStrafing, Vector2 MoveInput, float CameraYaw, float DeltaSeconds, float GroundSpeed, bool LandedFromTraversal, float StrafeWalkInputThreshold, float BlendedStrideMeters, float FreeWalkToRunSpeed = -1, float FreeRunToWalkSpeed = -1)
```

## Properties

```csharp
public bool IsGrounded { get; init; }
public float FeetY { get; init; }
public float VerticalSpeed { get; init; }
public bool IsMoving { get; init; }
public bool IsSprinting { get; init; }
public bool IsStrafing { get; init; }
public Vector2 MoveInput { get; init; }
public float CameraYaw { get; init; }
public float DeltaSeconds { get; init; }
public float GroundSpeed { get; init; }
public bool LandedFromTraversal { get; init; }
public float StrafeWalkInputThreshold { get; init; }
public float BlendedStrideMeters { get; init; }
public float FreeWalkToRunSpeed { get; init; }
public float FreeRunToWalkSpeed { get; init; }
```

## Operators

```csharp
public static bool operator !=(HumanoidLocomotionInput left, HumanoidLocomotionInput right)
public static bool operator ==(HumanoidLocomotionInput left, HumanoidLocomotionInput right)
```
