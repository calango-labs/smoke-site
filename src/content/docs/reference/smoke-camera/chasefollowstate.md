---
title: "ChaseFollowState"
description: "Per-vehicle memory of whether the chase camera has turned to watch a reverse."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Camera`](/reference/smoke-camera/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Camera/VehicleChaseCamera.cs)

Per-vehicle memory of whether the chase camera has turned to watch a reverse.

```csharp
public struct ChaseFollowState
```

## Fields

### ReverseSeconds

```csharp
public float ReverseSeconds
```

Seconds the vehicle has kept reversing above [`VehicleChaseCamera.ReverseFollowSpeedMetersPerSecond`](/reference/smoke-camera/vehiclechasecamera/).

### WatchingReverse

```csharp
public bool WatchingReverse
```

Whether the camera looks along the reverse (behind the vehicle) instead of over its bonnet.
