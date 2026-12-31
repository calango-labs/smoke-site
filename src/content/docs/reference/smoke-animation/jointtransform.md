---
title: "JointTransform"
description: "A joint's local translation, rotation and scale."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/JointTransform.cs)

A joint's local translation, rotation and scale.

```csharp
public readonly struct JointTransform : IEquatable<JointTransform>
```

[`JointTransform.ToMatrix`](/reference/smoke-animation/jointtransform/) composes scale, then rotation, then translation in `System.Numerics` row-vector order, matching glTF node TRS and `Smoke.Mathematics.Transform3`.

## Constructors

### JointTransform(Vector3, Quaternion, Vector3)

```csharp
public JointTransform(Vector3 Translation, Quaternion Rotation, Vector3 Scale)
```

A joint's local translation, rotation and scale.

[`JointTransform.ToMatrix`](/reference/smoke-animation/jointtransform/) composes scale, then rotation, then translation in `System.Numerics` row-vector order, matching glTF node TRS and `Smoke.Mathematics.Transform3`.

## Properties

```csharp
public Vector3 Translation { get; init; }
public Quaternion Rotation { get; init; }
public Vector3 Scale { get; init; }
public static JointTransform Identity { get; }
```

## Methods

```csharp
public Matrix4x4 ToMatrix()
```

## Operators

```csharp
public static bool operator !=(JointTransform left, JointTransform right)
public static bool operator ==(JointTransform left, JointTransform right)
```
