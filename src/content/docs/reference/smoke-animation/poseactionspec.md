---
title: "PoseActionSpec"
description: "Self-contained authored action specification injected into PoseInjectionHub."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/PoseInjectionHub.cs)

Self-contained authored action specification injected into [`PoseInjectionHub`](/reference/smoke-animation/poseinjectionhub/).

```csharp
public readonly struct PoseActionSpec : IEquatable<PoseActionSpec>
```

## Constructors

### PoseActionSpec(string, AnimationClip, PoseInjectionSite, BoneMask?, float, float, int, bool, bool, AnimationEventTrack?, MotionWarpWindow?)

```csharp
public PoseActionSpec(string Name, AnimationClip Clip, PoseInjectionSite Site, BoneMask? Mask = null, float BlendInSeconds = 0.12, float BlendOutSeconds = 0.16, int Priority = 0, bool Interruptible = true, bool Loops = false, AnimationEventTrack? Events = null, MotionWarpWindow? WarpWindow = null)
```

Self-contained authored action specification injected into [`PoseInjectionHub`](/reference/smoke-animation/poseinjectionhub/).

## Properties

```csharp
public string Name { get; init; }
public AnimationClip Clip { get; init; }
public PoseInjectionSite Site { get; init; }
public BoneMask? Mask { get; init; }
public float BlendInSeconds { get; init; }
public float BlendOutSeconds { get; init; }
public int Priority { get; init; }
public bool Interruptible { get; init; }
public bool Loops { get; init; }
public AnimationEventTrack? Events { get; init; }
public MotionWarpWindow? WarpWindow { get; init; }
```

## Operators

```csharp
public static bool operator !=(PoseActionSpec left, PoseActionSpec right)
public static bool operator ==(PoseActionSpec left, PoseActionSpec right)
```

## Related types

[`AnimationClip`](/reference/smoke-animation/animationclip/), [`AnimationEventTrack`](/reference/smoke-animation/animationeventtrack/), [`BoneMask`](/reference/smoke-animation/bonemask/), [`MotionWarpWindow`](/reference/smoke-animation/motionwarpwindow/), [`PoseInjectionSite`](/reference/smoke-animation/poseinjectionsite/)
