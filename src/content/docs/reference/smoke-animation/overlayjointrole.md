---
title: "OverlayJointRole"
description: "How LocomotionOverlayLayering combines one joint of an upper-body overlay with locomotion."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/LocomotionOverlayLayering.cs)

How [`LocomotionOverlayLayering`](/reference/smoke-animation/locomotionoverlaylayering/) combines one joint of an upper-body overlay with locomotion.

```csharp
public enum OverlayJointRole : byte
```

## Values

- `Additive = 0`: The overlay's offset from the rest pose is added on top of locomotion (torso, head, clavicles).
- `Locomotion = 1`: The joint takes the locomotion pose unchanged (a free arm).
- `Secondary = 2`: The overlay pose plus a share of the locomotion swing around its running average (a carrying arm).
- `Overlay = 3`: The overlay pose unchanged (a hand holding a weapon at a fixed angle).
