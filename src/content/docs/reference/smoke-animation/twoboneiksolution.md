---
title: "TwoBoneIkSolution"
description: "Solved joint position, clamped effector position, and bone orientations (+Z aim convention)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/TwoBoneIkSolver.cs)

Solved joint position, clamped effector position, and bone orientations (+Z aim convention).

```csharp
public readonly struct TwoBoneIkSolution
```

## Constructors

```csharp
public TwoBoneIkSolution(Vector3 jointPosition, Vector3 effectorPosition, Quaternion upperRotation, Quaternion lowerRotation, bool targetReached)
```

## Properties

```csharp
public Vector3 JointPosition { get; }
public Vector3 EffectorPosition { get; }
public Quaternion UpperRotation { get; }
public Quaternion LowerRotation { get; }
public bool TargetReached { get; }
```
