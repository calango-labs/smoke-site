---
title: "RagdollMotorProfile"
description: "Zero-allocation motor strength, spring compliance, and per-limb modulation parameters for an active ragdoll."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/RagdollBone.cs)

Zero-allocation motor strength, spring compliance, and per-limb modulation parameters for an active ragdoll.

```csharp
public struct RagdollMotorProfile
```

## Fields

### MaxTorque

```csharp
public float MaxTorque
```

For an average adult. The rig scales it with the mass and height of its [`RagdollShape`](/reference/smoke-physics/ragdollshape/).

Signatures without a description:

```csharp
public const int BoneCount = 11
public float GlobalStrength
public float SpringFrequency
public float DampingRatio
public float MaximumSpeed
public RagdollBoneMultipliers BoneMultipliers
```

## Properties

### ActiveLocomotion

```csharp
public static RagdollMotorProfile ActiveLocomotion { get; }
```

Crisp muscle tracking suited for active locomotion and upper-body hit recovery.

### Staggered

```csharp
public static RagdollMotorProfile Staggered { get; }
```

Reduced tone for staggered or unbalanced reactions.

### Dying

```csharp
public static RagdollMotorProfile Dying { get; }
```

Weak residual muscle tension used during stumble-to-death collapse.

### Limp

```csharp
public static RagdollMotorProfile Limp { get; }
```

Unpowered passive ragdoll profile with zero motor torque.

## Methods

### GetMultiplier(RagdollBone)

```csharp
public readonly float GetMultiplier(RagdollBone bone)
```

Gets the per-bone stiffness multiplier in \[0, 2\] for `bone`.

### SetMultiplier(RagdollBone, float)

```csharp
public void SetMultiplier(RagdollBone bone, float value)
```

Sets the per-bone stiffness multiplier (clamped to \[0, 2\]) for `bone`.

### CreateUniform(float, float, float, float, float)

```csharp
public static RagdollMotorProfile CreateUniform(float globalStrength, float springFrequency, float dampingRatio, float maxTorque, float maximumSpeed = 18)
```

Creates a motor profile with uniform per-bone multipliers set to 1.0.

## Related types

[`RagdollBone`](/reference/smoke-physics/ragdollbone/), [`RagdollBoneMultipliers`](/reference/smoke-physics/ragdollbonemultipliers/)
