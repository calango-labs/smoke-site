---
title: "VehicleMountedCamera"
description: "Vehicle-mounted views such as hood and cockpit."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Camera`](/reference/smoke-camera/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Camera/VehicleMountedCamera.cs)

Vehicle-mounted views such as hood and cockpit. The camera follows the full vehicle orientation, including pitch and roll, so it stays upright relative to the vehicle through loops and banked turns. The vehicle's nose is local -Z.

```csharp
public static class VehicleMountedCamera
```

## Methods

### Create(Vector3, Quaternion, Vector3, float, bool, float, float)

```csharp
public static Camera3D Create(Vector3 vehiclePosition, Quaternion vehicleOrientation, Vector3 localOffset, float verticalFovRadians = 1.0899948, bool lookBack = false, float nearPlane = 0.1, float farPlane = 500)
```

- `vehiclePosition`: Drawn (interpolated) vehicle position.
- `vehicleOrientation`: Drawn vehicle orientation, or the result of [`VehicleMountedCamera.Damp`](/reference/smoke-camera/vehiclemountedcamera/).
- `localOffset`: Eye position in vehicle space; +Y up, -Z toward the nose.
- `lookBack`: Turns the view toward the tail without moving the eye.

### Damp(ref MountedCameraState, Quaternion, float, float)

```csharp
public static Quaternion Damp(ref MountedCameraState state, Quaternion vehicleOrientation, float smoothSeconds, float deltaSeconds)
```

Smooths chassis vibration out of the view orientation along the shortest rotation, without smoothing position, which would lag behind at speed. A `smoothSeconds` of zero is rigid.

## Related types

[`MountedCameraState`](/reference/smoke-camera/mountedcamerastate/), [`Camera3D`](/reference/smoke-mathematics/camera3d/)
