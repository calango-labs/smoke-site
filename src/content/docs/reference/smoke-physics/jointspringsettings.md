---
title: "JointSpringSettings"
description: "Spring frequency (Hz) and damping ratio controlling joint compliance."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/PhysicsConstraintId.cs)

Spring frequency (Hz) and damping ratio controlling joint compliance.

```csharp
public readonly struct JointSpringSettings : IEquatable<JointSpringSettings>
```

## Constructors

### JointSpringSettings(float, float)

```csharp
public JointSpringSettings(float Frequency, float DampingRatio)
```

Spring frequency (Hz) and damping ratio controlling joint compliance.

## Properties

### RigidJoint

```csharp
public static JointSpringSettings RigidJoint { get; }
```

Stiff spring suited for anatomical socket and angle-limit constraints.

### MuscleDefault

```csharp
public static JointSpringSettings MuscleDefault { get; }
```

Compliant spring suited for muscle-driven angular servos.

Signatures without a description:

```csharp
public float Frequency { get; init; }
public float DampingRatio { get; init; }
```

## Operators

```csharp
public static bool operator !=(JointSpringSettings left, JointSpringSettings right)
public static bool operator ==(JointSpringSettings left, JointSpringSettings right)
```
