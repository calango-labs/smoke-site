---
title: "JointRotation"
description: "A joint index with the local rotation it takes in a pose, such as a finger's curl in a fist."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/JointRotation.cs)

A joint index with the local rotation it takes in a pose, such as a finger's curl in a fist.

```csharp
public readonly struct JointRotation : IEquatable<JointRotation>
```

## Constructors

### JointRotation(int, Quaternion)

```csharp
public JointRotation(int Joint, Quaternion Rotation)
```

A joint index with the local rotation it takes in a pose, such as a finger's curl in a fist.

## Properties

```csharp
public int Joint { get; init; }
public Quaternion Rotation { get; init; }
```

## Operators

```csharp
public static bool operator !=(JointRotation left, JointRotation right)
public static bool operator ==(JointRotation left, JointRotation right)
```
