---
title: "Skeleton"
description: "An immutable joint hierarchy with rest poses and inverse bind matrices."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/Skeleton.cs)

An immutable joint hierarchy with rest poses and inverse bind matrices.

```csharp
public sealed class Skeleton
```

Joint indices are palette indices: a skinned vertex's joint index selects the same entry in the joint palette. Joints may appear in any order; [`Skeleton.EvaluationOrder`](/reference/smoke-animation/skeleton/) lists them parents first. A root joint's model transform is its local transform composed with [`Skeleton.GetRootParentTransform`](/reference/smoke-animation/skeleton/), which carries the static transforms of any non-joint ancestors.

## Constructors

```csharp
public Skeleton(ReadOnlySpan<string> names, ReadOnlySpan<int> parents, ReadOnlySpan<JointTransform> restPose, ReadOnlySpan<Matrix4x4> inverseBindMatrices, ReadOnlySpan<Matrix4x4> rootParentTransforms = default, HumanoidRigProfile? profile = null)
```

## Fields

### MaximumJoints

```csharp
public const int MaximumJoints = 256
```

Upper bound on joints per skeleton. It bounds the per-instance GPU palette.

## Properties

### Humanoid

```csharp
public HumanoidRig Humanoid { get; }
```

Resolves humanoid landmarks on first use without changing authored joint names.

### EvaluationOrder

```csharp
public ReadOnlySpan<int> EvaluationOrder { get; }
```

Joint indices ordered so that every parent precedes its children.

Signatures without a description:

```csharp
public int JointCount { get; }
public ReadOnlySpan<string> Names { get; }
public ReadOnlySpan<int> Parents { get; }
public ReadOnlySpan<JointTransform> RestPose { get; }
public ReadOnlySpan<Matrix4x4> InverseBindMatrices { get; }
```

## Methods

### GetRootParentTransform(int)

```csharp
public Matrix4x4 GetRootParentTransform(int joint)
```

The static model transform applied above a root joint. Identity for non-root joints.

Signatures without a description:

```csharp
public int IndexOf(string name)
```

## Related types

[`HumanoidRig`](/reference/smoke-animation/humanoidrig/), [`HumanoidRigProfile`](/reference/smoke-animation/humanoidrigprofile/), [`JointTransform`](/reference/smoke-animation/jointtransform/)
