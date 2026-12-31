---
title: "VaultIkSolver"
description: "Allocation-free Two-Bone IK refinement pass for vaulting and ledge mantling that plants hands onto the obstacle lip and lifts feet above obstacle/terrain clipping thresholds."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/VaultIkSolver.cs)

Allocation-free Two-Bone IK refinement pass for vaulting and ledge mantling that plants hands onto the obstacle lip and lifts feet above obstacle/terrain clipping thresholds.

```csharp
public static class VaultIkSolver
```

## Methods

```csharp
public static void Solve(Skeleton skeleton, Span<JointTransform> localPose, Span<Matrix4x4> modelTransforms, in VaultArmChain leftArm, in VaultArmChain rightArm, in FootIkChain leftLeg, in FootIkChain rightLeg, in VaultIkTargets targets)
```

## Related types

[`FootIkChain`](/reference/smoke-animation/footikchain/), [`JointTransform`](/reference/smoke-animation/jointtransform/), [`Skeleton`](/reference/smoke-animation/skeleton/), [`VaultArmChain`](/reference/smoke-animation/vaultarmchain/), [`VaultIkTargets`](/reference/smoke-animation/vaultiktargets/)
