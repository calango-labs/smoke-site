---
title: "TwoBoneIkTarget"
description: "Input description for analytical 3D Two-Bone IK (e.g."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/TwoBoneIkSolver.cs)

Input description for analytical 3D Two-Bone IK (e.g. support hand to `Socket_Grip_Support`).

```csharp
public readonly struct TwoBoneIkTarget
```

## Constructors

```csharp
public TwoBoneIkTarget(Vector3 rootPosition, Vector3 targetPosition, Vector3 poleVector, float upperBoneLength, float lowerBoneLength)
```

## Properties

```csharp
public Vector3 RootPosition { get; }
public Vector3 TargetPosition { get; }
public Vector3 PoleVector { get; }
public float UpperBoneLength { get; }
public float LowerBoneLength { get; }
```
