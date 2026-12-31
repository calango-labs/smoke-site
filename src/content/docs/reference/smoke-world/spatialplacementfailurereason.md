---
title: "SpatialPlacementFailureReason"
description: "Reason why a candidate 3D spatial placement was rejected."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/SpatialPlacementValidator.cs)

Reason why a candidate 3D spatial placement was rejected.

```csharp
public enum SpatialPlacementFailureReason : byte
```

## Values

- `None = 0`
- `InvalidPose = 1`
- `InsufficientSupport = 2`
- `ExcessiveSlope = 3`
- `UnevenSupport = 4`
- `BlockedOverlap = 5`
