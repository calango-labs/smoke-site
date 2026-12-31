---
title: "AssetSocketBinding"
description: "Resolved socket or mechanical bone binding extracted from a glTF scene."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/AssetConventions.cs)

Resolved socket or mechanical bone binding extracted from a glTF scene.

```csharp
public readonly struct AssetSocketBinding : IEquatable<AssetSocketBinding>
```

## Constructors

### AssetSocketBinding(string, int, int, int, Transform3, Transform3)

```csharp
public AssetSocketBinding(string Name, int NodeIndex, int JointIndex, int ParentJointIndex, Transform3 LocalTransform, Transform3 BindModelTransform)
```

Resolved socket or mechanical bone binding extracted from a glTF scene.

## Properties

```csharp
public string Name { get; init; }
public int NodeIndex { get; init; }
public int JointIndex { get; init; }
public int ParentJointIndex { get; init; }
public Transform3 LocalTransform { get; init; }
public Transform3 BindModelTransform { get; init; }
public bool IsPresent { get; }
```

## Methods

### EvaluateModelMatrix(ReadOnlySpan&lt;Matrix4x4>)

```csharp
public Matrix4x4 EvaluateModelMatrix(ReadOnlySpan<Matrix4x4> jointModelTransforms)
```

Evaluates the socket's model-space matrix given live animated `jointModelTransforms`.

Signatures without a description:

```csharp
public static AssetSocketBinding Missing(string name)
```

## Operators

```csharp
public static bool operator !=(AssetSocketBinding left, AssetSocketBinding right)
public static bool operator ==(AssetSocketBinding left, AssetSocketBinding right)
```

## Related types

[`Transform3`](/reference/smoke-mathematics/transform3/)
