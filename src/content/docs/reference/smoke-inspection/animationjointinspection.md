---
title: "AnimationJointInspection"
description: "Public class in Smoke.Inspection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/SubsystemInspection.cs)

```csharp
public sealed record AnimationJointInspection : IEquatable<AnimationJointInspection>
```

## Constructors

```csharp
public AnimationJointInspection(string JointName, int JointIndex, Vector3 LocalTranslation, Quaternion LocalRotation, Vector3 WorldPosition, Quaternion WorldRotation)
```

## Properties

```csharp
public string JointName { get; init; }
public int JointIndex { get; init; }
public Vector3 LocalTranslation { get; init; }
public Quaternion LocalRotation { get; init; }
public Vector3 WorldPosition { get; init; }
public Quaternion WorldRotation { get; init; }
```

## Operators

```csharp
public static bool operator !=(AnimationJointInspection? left, AnimationJointInspection? right)
public static bool operator ==(AnimationJointInspection? left, AnimationJointInspection? right)
```
