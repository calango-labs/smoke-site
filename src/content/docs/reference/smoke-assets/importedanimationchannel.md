---
title: "ImportedAnimationChannel"
description: "Keyframes for one TRS component of one scene node."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/ImportedScene.cs)

Keyframes for one TRS component of one scene node.

```csharp
public sealed class ImportedAnimationChannel
```

Rotation values are normalized XYZW quaternions. Translation and scale values store XYZ with W = 0.

## Properties

```csharp
public int NodeIndex { get; }
public AnimationPath Path { get; }
public AnimationInterpolation Interpolation { get; }
public ReadOnlyMemory<float> Times { get; }
public ReadOnlyMemory<Vector4> Values { get; }
```

## Related types

[`AnimationInterpolation`](/reference/smoke-animation/animationinterpolation/), [`AnimationPath`](/reference/smoke-animation/animationpath/)
