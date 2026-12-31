---
title: "LimbPole"
description: "Pole positions for two-bone limbs from a bend direction carried with the body (the pelvis, the chest) instead of a fixed world point, so the knee or elbow follows the limb as the body turns."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/LimbPole.cs)

Pole positions for two-bone limbs from a bend direction carried with the body (the pelvis, the chest) instead of a fixed world point, so the knee or elbow follows the limb as the body turns. The bend direction is the hint with the part along the limb removed: it changes smoothly with the limb everywhere except where the limb lines up exactly with the hint (a bend direction cannot be defined there, and any rule must switch sides as the limb passes through), so choose a hint the limb stays well clear of.

```csharp
public static class LimbPole
```

## Methods

### FromHint(Vector3, Vector3, Vector3, Vector3)

```csharp
public static Vector3 FromHint(Vector3 root, Vector3 target, Vector3 hint, Vector3 fallbackSide)
```

A pole point for the limb from `root` to `target` whose middle joint should bend toward `hint` (a direction, not a point), one meter from `root`. When the hint lines up with the limb the bend goes to the direction at right angles to the limb and to `fallbackSide` (the body's side axis).
