---
title: "AnimationClipMirror"
description: "Bakes a left-right mirrored copy of a clip, so one authored action (getting out of the driver door) also serves the other side (getting out of the passenger door)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/AnimationClipMirror.cs)

Bakes a left-right mirrored copy of a clip, so one authored action (getting out of the driver door) also serves the other side (getting out of the passenger door).

```csharp
public static class AnimationClipMirror
```

Each frame is mirrored in model space across the model's X = 0 plane: a joint takes the mirrored model transform of its counterpart on the other side (Left/Right, .L/.R, \_L/\_R in its name; centre joints take their own). Left and right bones of a rig rarely have mirrored local axes, so each joint's rest frame is restored with a fixed correction measured on the rest pose; the mirrored rest pose is therefore the rest pose itself, and skinning sees ordinary joint rotations. Keys are baked at a fixed rate with linear interpolation. Loading-time only: it allocates.

## Methods

### Counterpart(Skeleton, int)

```csharp
public static int Counterpart(Skeleton skeleton, int joint)
```

The joint on the other side of the body with the same role, or `joint` itself on the centre line.

Signatures without a description:

```csharp
public static AnimationClip Mirror(Skeleton skeleton, AnimationClip clip, float framesPerSecond = 30)
```

## Related types

[`AnimationClip`](/reference/smoke-animation/animationclip/), [`Skeleton`](/reference/smoke-animation/skeleton/)
