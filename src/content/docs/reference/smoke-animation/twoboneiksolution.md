---
title: "TwoBoneIkSolution"
description: "Solved joint position, clamped effector position, and bone orientations (+Z aim convention)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/TwoBoneIkSolver.cs)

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
