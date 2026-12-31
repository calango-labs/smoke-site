---
title: "ArticulatedJointDescriptor"
description: "Immutable specification of an articulated joint connecting two bodies in an ArticulatedRigDefinition."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/ArticulatedRigDefinition.cs)

Immutable specification of an articulated joint connecting two bodies in an [`ArticulatedRigDefinition`](/reference/smoke-physics/articulatedrigdefinition/).

```csharp
public readonly struct ArticulatedJointDescriptor : IEquatable<ArticulatedJointDescriptor>
```

## Constructors

### ArticulatedJointDescriptor(int, int, Vector3, Vector3, Vector3, Vector3, float, Vector3, Vector3, float, float, bool, bool, JointSpringSettings?)

```csharp
public ArticulatedJointDescriptor(int ParentBodyIndex, int ChildBodyIndex, Vector3 LocalOffsetA, Vector3 LocalOffsetB, Vector3 SwingAxisA, Vector3 SwingAxisB, float MaxSwingAngleRadians, Vector3 TwistAxis, Vector3 TwistZeroAxis, float MinTwistAngleRadians, float MaxTwistAngleRadians, bool HasSwingLimit = true, bool HasTwistLimit = true, JointSpringSettings? LimitSpring = null)
```

Immutable specification of an articulated joint connecting two bodies in an [`ArticulatedRigDefinition`](/reference/smoke-physics/articulatedrigdefinition/).

## Properties

```csharp
public int ParentBodyIndex { get; init; }
public int ChildBodyIndex { get; init; }
public Vector3 LocalOffsetA { get; init; }
public Vector3 LocalOffsetB { get; init; }
public Vector3 SwingAxisA { get; init; }
public Vector3 SwingAxisB { get; init; }
public float MaxSwingAngleRadians { get; init; }
public Vector3 TwistAxis { get; init; }
public Vector3 TwistZeroAxis { get; init; }
public float MinTwistAngleRadians { get; init; }
public float MaxTwistAngleRadians { get; init; }
public bool HasSwingLimit { get; init; }
public bool HasTwistLimit { get; init; }
public JointSpringSettings? LimitSpring { get; init; }
```

## Methods

### BallSocket(int, int, Vector3, Vector3, float, float, float, Vector3?, Vector3?, Vector3?, Vector3?, bool, bool, JointSpringSettings?)

```csharp
public static ArticulatedJointDescriptor BallSocket(int parentBodyIndex, int childBodyIndex, Vector3 localOffsetA, Vector3 localOffsetB, float maxSwingAngleRadians = 1.2, float minTwistAngleRadians = -0.6, float maxTwistAngleRadians = 0.6, Vector3? swingAxisA = null, Vector3? swingAxisB = null, Vector3? twistAxis = null, Vector3? twistZeroAxis = null, bool hasSwingLimit = true, bool hasTwistLimit = true, JointSpringSettings? limitSpring = null)
```

Creates a ball-socket joint with optional symmetric swing and twist limits.

## Operators

```csharp
public static bool operator !=(ArticulatedJointDescriptor left, ArticulatedJointDescriptor right)
public static bool operator ==(ArticulatedJointDescriptor left, ArticulatedJointDescriptor right)
```

## Related types

[`JointSpringSettings`](/reference/smoke-physics/jointspringsettings/)
