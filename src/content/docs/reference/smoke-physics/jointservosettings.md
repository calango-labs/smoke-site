---
title: "JointServoSettings"
description: "Speed and torque ceiling parameters for an angular servo motor."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/PhysicsConstraintId.cs)

Speed and torque ceiling parameters for an angular servo motor.

```csharp
public readonly struct JointServoSettings : IEquatable<JointServoSettings>
```

## Constructors

### JointServoSettings(float, float, float)

```csharp
public JointServoSettings(float MaximumSpeed, float BaseSpeed, float MaximumForce)
```

Speed and torque ceiling parameters for an angular servo motor.

## Properties

### Unlimited

```csharp
public static JointServoSettings Unlimited { get; }
```

Unbounded speed and force servo configuration.

Signatures without a description:

```csharp
public float MaximumSpeed { get; init; }
public float BaseSpeed { get; init; }
public float MaximumForce { get; init; }
```

## Operators

```csharp
public static bool operator !=(JointServoSettings left, JointServoSettings right)
public static bool operator ==(JointServoSettings left, JointServoSettings right)
```
