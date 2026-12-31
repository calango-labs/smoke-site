---
title: "RootMotionExtractor"
description: "Allocation-free root motion extractor for locomotion, vaulting, and melee lunge clips."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/RootMotionExtractor.cs)

Allocation-free root motion extractor for locomotion, vaulting, and melee lunge clips. Provides both legacy authored-space interval sampling ([`RootMotionExtractor.SampleDelta`](/reference/smoke-animation/rootmotionextractor/)) and relative multi-cycle advance extraction ([`RootMotionExtractor.SampleRelativeAdvance`](/reference/smoke-animation/rootmotionextractor/)).

```csharp
public static class RootMotionExtractor
```

## Fields

### MaxLoopCycles

```csharp
public const long MaxLoopCycles = 1073741824
```

Maximum number of full loop cycles supported by [`RootMotionExtractor.SampleRelativeAdvance`](/reference/smoke-animation/rootmotionextractor/) in a single call. Chosen to preserve single-precision phase remainder accuracy within IEEE 754 double intermediate arithmetic.

## Methods

### SampleDelta(Skeleton, AnimationClip, int, float, float, bool, Span&lt;JointTransform>, Span&lt;JointTransform>)

```csharp
public static RootMotionDelta SampleDelta(Skeleton skeleton, AnimationClip clip, int rootJointIndex, float previousTime, float currentTime, bool loop, Span<JointTransform> scratchPrev, Span<JointTransform> scratchCurr)
```

Samples root joint translation and yaw deltas between two clip-local timestamps in the clip's authored space. Preserved for existing callers that query single-step local intervals.

Because two identical local timestamps carry no cycle count, `currentTime` equal to `previousTime` returns zero motion. For multi-cycle advances or curved clips that require relative-frame composition, use [`RootMotionExtractor.SampleRelativeAdvance`](/reference/smoke-animation/rootmotionextractor/).

### SampleRelativeAdvance(Skeleton, AnimationClip, int, float, float, bool, out float)

```csharp
public static RootMotionDelta SampleRelativeAdvance(Skeleton skeleton, AnimationClip clip, int rootJointIndex, float startTime, float deltaTime, bool loop, out float endTime)
```

Extracts the relative root motion produced by advancing `clip` from `startTime` by `deltaTime` seconds, composing rotations and translations across zero, one, or many loop seams.

- `skeleton`: Skeleton owning the root joint and its rest pose fallback for unanimated channels.
- `clip`: Animation clip compatible with `skeleton`.
- `rootJointIndex`: Index of a root joint in `skeleton` (`Parents[rootJointIndex] < 0`).
- `startTime`: Starting clip-local time in seconds (finite, non-negative). When `loop` is `true`, values at or beyond [`AnimationClip.Duration`](/reference/smoke-animation/animationclip/) wrap modulo duration (so `Duration` normalizes to `0`). When `loop` is `false`, values are clamped to `[0, Duration]`.
- `deltaTime`: Positive or zero advance duration in seconds (finite, non-negative). Zero returns identity motion. When `loop` is `true`, the implied cycle count must not exceed [`RootMotionExtractor.MaxLoopCycles`](/reference/smoke-animation/rootmotionextractor/). When `loop` is `false`, time past [`AnimationClip.Duration`](/reference/smoke-animation/animationclip/) saturates at the clip end without generating extra motion.
- `loop`: Whether the clip repeats across its [`AnimationClip.Duration`](/reference/smoke-animation/animationclip/) seam.
- `endTime`: Resulting clip-local time in seconds after the advance: in `[0, Duration)` when `loop` is `true` (exact seam wraps to `0`), clamped to `[0, Duration]` when `loop` is `false`, or `0` when [`AnimationClip.Duration`](/reference/smoke-animation/animationclip/) is zero.
- Returns: A [`RootMotionDelta`](/reference/smoke-animation/rootmotiondelta/) whose [`RootMotionDelta.TranslationDelta`](/reference/smoke-animation/rootmotiondelta/) is expressed in the root's starting horizontal frame at `startTime` (with `UnitY` vertical and `UnitZ` forward at yaw 0) and whose [`RootMotionDelta.YawDeltaRadians`](/reference/smoke-animation/rootmotiondelta/) is the equivalent net yaw change in radians wrapped to `(-pi, pi]`, positive counter-clockwise around `UnitY` (right-handed, matching `CreateFromAxisAngle`).
- Throws `ArgumentNullException`: `skeleton` or `clip` is `null`.
- Throws `ArgumentException`: `clip` joint count does not match `skeleton`, or `rootJointIndex` is not a root joint (`Parents[rootJointIndex] >= 0`).
- Throws `ArgumentOutOfRangeException`: `rootJointIndex` is out of range, `startTime` or `deltaTime` is negative or non-finite, the looping advance exceeds [`RootMotionExtractor.MaxLoopCycles`](/reference/smoke-animation/rootmotionextractor/), or the composed translation overflows single-precision finite range.

Relative extraction subtracts the initial root offset and rotates horizontal displacement by the inverse of the starting yaw, so a non-zero initial offset or a rigid global yaw rotation of the authored clip does not inject phantom drift across loop cycles. Vertical (`Y`) motion is additive and unaffected by yaw.

Full loop cycles are composed in `O(log cycles)` via exponentiation by squaring in double precision rather than iterating per cycle or scaling translation linearly. Track lookup scans [`AnimationClip.Tracks`](/reference/smoke-animation/animationclip/) once per call (`O(tracks + log cycles)`) with zero managed allocations and without evaluating non-root joints.

Limitations: [`RootMotionDelta`](/reference/smoke-animation/rootmotiondelta/) represents 3D translation plus planar yaw, not a full 6-DOF rigid transform. Scale tracks are ignored, and multi-turn yaw is normalized modulo `2*pi` (authored turns cannot be recovered from endpoint quaternions alone). When pitch/roll aligns the transformed `+Z` axis nearly vertically (`x^2 + z^2 <= 1e-10`), yaw falls back to projecting transformed `+X` onto the XZ plane. Zero-duration clips return identity motion with `endTime` set to `0`.

### Compose(RootMotionDelta, RootMotionDelta)

```csharp
public static RootMotionDelta Compose(RootMotionDelta first, RootMotionDelta second)
```

Composes two relative root motion deltas in temporal order: applies `first`, then rotates `second`'s translation by `first`'s yaw around `UnitY`, adds the translations, and wraps the combined yaw to `(-pi, pi]`.

### StripHorizontalRootTranslation(Span&lt;JointTransform>, int)

```csharp
public static void StripHorizontalRootTranslation(Span<JointTransform> localPose, int rootJointIndex)
```

Zeroes the horizontal XZ translation on the root joint after root motion has been applied to character physics.

## Related types

[`AnimationClip`](/reference/smoke-animation/animationclip/), [`JointTransform`](/reference/smoke-animation/jointtransform/), [`RootMotionDelta`](/reference/smoke-animation/rootmotiondelta/), [`Skeleton`](/reference/smoke-animation/skeleton/)
