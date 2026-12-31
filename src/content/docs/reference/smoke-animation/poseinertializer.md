---
title: "PoseInertializer"
description: "Inertialization: hides a pose discontinuity (a state change, a cut to another clip) by adding the difference between the old and the new pose on top of the new one and letting that difference die away along a quintic that starts with the old pose's own velocity and ends at rest."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/PoseInertializer.cs)

Inertialization: hides a pose discontinuity (a state change, a cut to another clip) by adding the difference between the old and the new pose on top of the new one and letting that difference die away along a quintic that starts with the old pose's own velocity and ends at rest. The first frame after [`PoseInertializer.Begin`](/reference/smoke-animation/poseinertializer/) equals the old pose; the new pose then takes over without a blend that would drag two animations through each other (no foot sliding from a crossfade, no pop). The new pose keeps playing underneath at full speed.

```csharp
public sealed class PoseInertializer
```

Per joint, translation and scale fade as vectors and rotation as the rotation vector of the delta that turns the new rotation into the old one (the delta is applied on the parent-space side). Allocation-free after construction.

## Constructors

```csharp
public PoseInertializer(int jointCount)
```

## Properties

### IsActive

```csharp
public bool IsActive { get; }
```

True while an offset is still dying away.

Signatures without a description:

```csharp
public int JointCount { get; }
```

## Methods

### Begin(ReadOnlySpan&lt;JointTransform>, ReadOnlySpan&lt;JointTransform>, float)

```csharp
public void Begin(ReadOnlySpan<JointTransform> source, ReadOnlySpan<JointTransform> target, float durationSeconds)
```

Starts hiding the jump from `source` (the pose that was on screen) to `target` (the pose that plays from now on). The offset dies away over `durationSeconds`, starting at rest.

### Begin(ReadOnlySpan&lt;JointTransform>, ReadOnlySpan&lt;JointTransform>, ReadOnlySpan&lt;JointTransform>, ReadOnlySpan&lt;JointTransform>, float, float)

```csharp
public void Begin(ReadOnlySpan<JointTransform> source, ReadOnlySpan<JointTransform> previousSource, ReadOnlySpan<JointTransform> target, ReadOnlySpan<JointTransform> previousTarget, float stepSeconds, float durationSeconds)
```

As [`PoseInertializer.Begin`](/reference/smoke-animation/poseinertializer/), but the offset starts with the velocity the source was moving away from the target with, so the motion does not stop dead at the cut.

- `previousSource`: The source pose `stepSeconds` earlier.
- `previousTarget`: The target pose `stepSeconds` earlier (or the target itself when it is at rest).

### Cancel()

```csharp
public void Cancel()
```

Stops hiding any jump.

### Apply(Span&lt;JointTransform>, float)

```csharp
public void Apply(Span<JointTransform> pose, float deltaSeconds)
```

Advances time by `deltaSeconds` and adds the remaining offset to `pose`.

The first call after [`PoseInertializer.Begin`](/reference/smoke-animation/poseinertializer/) should pass 0 so that frame shows exactly the source pose.

### Decay(float, float, float, float)

```csharp
public static float Decay(float x0, float v0, float t, float duration)
```

The offset `x(t)` that starts at `x0` with velocity `v0` and reaches rest (zero value, velocity and acceleration) at `duration`: a quintic with no second-derivative term at the start.

## Related types

[`JointTransform`](/reference/smoke-animation/jointtransform/)
