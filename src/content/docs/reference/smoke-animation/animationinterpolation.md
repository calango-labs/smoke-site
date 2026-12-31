---
title: "AnimationInterpolation"
description: "Keyframe interpolation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/AnimationClip.cs)

Keyframe interpolation. glTF CUBICSPLINE is not supported.

```csharp
public enum AnimationInterpolation
```

## Values

- `Linear = 0`: Linear interpolation for translation and scale; spherical linear interpolation for rotation.
- `Step = 1`: Holds each key's value until the next key time.
