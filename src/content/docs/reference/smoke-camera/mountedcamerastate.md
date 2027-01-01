---
title: "MountedCameraState"
description: "Per-camera memory of VehicleMountedCamera.Damp."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Camera`](/reference/smoke-camera/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Camera/VehicleMountedCamera.cs)

Per-camera memory of [`VehicleMountedCamera.Damp`](/reference/smoke-camera/vehiclemountedcamera/).

```csharp
public struct MountedCameraState
```

## Fields

### Initialized

```csharp
public bool Initialized
```

False until the first update, which snaps instead of blending. Clear it after teleporting.

Signatures without a description:

```csharp
public Quaternion Orientation
```
