---
title: "VehicleFollowState"
description: "Operational state reported by a VehicleRouteFollower."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/VehicleRouteFollower.cs)

Operational state reported by a [`VehicleRouteFollower`](/reference/smoke-navigation/vehicleroutefollower/).

```csharp
public enum VehicleFollowState : byte
```

## Values

- `Idle = 0`
- `Following = 1`
- `Arrived = 2`
- `Replanned = 3`
- `StoppedSafely = 4`
