---
title: "PoseBlend"
description: "Allocation-free weighted blending of local poses."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/PoseBlend.cs)

Allocation-free weighted blending of local poses.

```csharp
public static class PoseBlend
```

Translation and scale blend as weighted linear averages. Rotation blends by normalized linear interpolation (nlerp): the weighted quaternions are summed and the sum is normalized. Before summing, each joint's rotation is negated when it lies in the opposite hemisphere from the joint's reference rotation, which is the rotation of the first pose with a positive weight. `q` and `-q` are the same rotation, so this keeps the blend on the shortest arc instead of passing through the long way round.

Nlerp is used instead of slerp because a weighted average of N rotations has no closed-form slerp: chained pairwise slerps depend on the order of the poses. The normalized weighted sum is commutative, needs no trigonometry and is exact at the endpoints and at the midpoint of two rotations. It eases the angular velocity between them, which matters little for blending poses of the same skeleton that lie close together. Clip keys are still sampled with slerp, as glTF specifies.

## Methods

### SampleLayer(AnimationClip, float, float, BoneMask?, ReadOnlySpan&lt;JointTransform>, Span&lt;JointTransform>, Span&lt;JointTransform>)

```csharp
public static void SampleLayer(AnimationClip clip, float time, float weight, BoneMask? mask, ReadOnlySpan<JointTransform> referencePose, Span<JointTransform> pose, Span<JointTransform> scratch)
```

Samples an authored layer and blends it over the current local pose before IK or palette evaluation.

### Blend(ReadOnlySpan&lt;JointTransform>, ReadOnlySpan&lt;float>, Span&lt;JointTransform>)

```csharp
public static void Blend(ReadOnlySpan<JointTransform> poses, ReadOnlySpan<float> weights, Span<JointTransform> result)
```

Blends `weights.Length` poses stored back to back in `poses`.

- `poses`: Pose `i` occupies `[i * result.Length, (i + 1) * result.Length)`.
- `weights`: Non-negative finite weights with a positive sum. They are normalized, so only their ratios matter. A pose with zero weight is skipped and may hold stale data.
- `result`: The blended pose, one entry per joint. It may not overlap `poses`.

### Lerp(ReadOnlySpan&lt;JointTransform>, ReadOnlySpan&lt;JointTransform>, float, Span&lt;JointTransform>)

```csharp
public static void Lerp(ReadOnlySpan<JointTransform> from, ReadOnlySpan<JointTransform> to, float amount, Span<JointTransform> result)
```

Blends two poses: `amount` 0 gives `from` and 1 gives `to`.

This matches [`PoseBlend.Blend`](/reference/smoke-animation/poseblend/) with weights `(1 - amount, amount)`. `result` may alias either input.

### Lerp(in JointTransform, in JointTransform, float)

```csharp
public static JointTransform Lerp(in JointTransform from, in JointTransform to, float amount)
```

Blends two joint transforms with nlerp on the shortest arc for rotation.

### Nlerp(Quaternion, Quaternion, float)

```csharp
public static Quaternion Nlerp(Quaternion from, Quaternion to, float amount)
```

Normalized linear interpolation along the shortest arc between two unit quaternions.

### BlendMasked(ReadOnlySpan&lt;JointTransform>, ReadOnlySpan&lt;JointTransform>, BoneMask, float, Span&lt;JointTransform>)

```csharp
public static void BlendMasked(ReadOnlySpan<JointTransform> basePose, ReadOnlySpan<JointTransform> overlay, BoneMask mask, float layerWeight, Span<JointTransform> result)
```

Blends `overlay` over `basePose` using per-joint weights from `mask` scaled by `layerWeight`. `result` may alias either input pose.

### AddAdditive(ReadOnlySpan&lt;JointTransform>, ReadOnlySpan&lt;JointTransform>, ReadOnlySpan&lt;JointTransform>, float, Span&lt;JointTransform>)

```csharp
public static void AddAdditive(ReadOnlySpan<JointTransform> basePose, ReadOnlySpan<JointTransform> additivePose, ReadOnlySpan<JointTransform> referencePose, float weight, Span<JointTransform> result)
```

Applies an additive pose delta (difference between `additivePose` and `referencePose`) onto `basePose` scaled by `weight`. `result` may alias `basePose`.

## Related types

[`AnimationClip`](/reference/smoke-animation/animationclip/), [`BoneMask`](/reference/smoke-animation/bonemask/), [`JointTransform`](/reference/smoke-animation/jointtransform/)
