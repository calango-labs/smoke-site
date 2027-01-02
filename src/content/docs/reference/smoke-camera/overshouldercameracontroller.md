---
title: "OverShoulderCameraController"
description: "Over-the-shoulder camera for third-person shooters."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Camera`](/reference/smoke-camera/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Camera/OverShoulderCameraController.cs)

Over-the-shoulder camera for third-person shooters. Blends distance, shoulder offset, field of view and look sensitivity between exploring and aiming, swaps shoulders, and keeps the eye in front of world geometry.

```csharp
public class OverShoulderCameraController : ThirdPersonCameraBase
```

Call [`OverShoulderCameraController.Update`](/reference/smoke-camera/overshouldercameracontroller/) once per step. [`OverShoulderCameraController.Pose`](/reference/smoke-camera/overshouldercameracontroller/) and [`OverShoulderCameraController.GetCamera`](/reference/smoke-camera/overshouldercameracontroller/) only read the result, so any number of consumers see the same view. Changing [`ThirdPersonCameraBase.Yaw`](/reference/smoke-camera/thirdpersoncamerabase/) and other settings takes effect on the next update.

## Constructors

### OverShoulderCameraController()

```csharp
public OverShoulderCameraController()
```

Creates a camera 3.2 units behind the right shoulder, looking slightly down.

## Properties

### Aiming

```csharp
public bool Aiming { get; set; }
```

Whether the player is aiming. The view blends toward the aim settings over [`OverShoulderCameraController.AimTransitionSeconds`](/reference/smoke-camera/overshouldercameracontroller/).

### AimBlend

```csharp
public float AimBlend { get; }
```

Eased aim weight from 0 (exploring) to 1 (aiming).

### IsLeftShoulder

```csharp
public bool IsLeftShoulder { get; }
```

Whether the camera is on, or moving to, the left shoulder.

### AimTransitionSeconds

```csharp
public float AimTransitionSeconds { get; set; }
```

Seconds for a full transition between exploring and aiming. Zero switches on the next update.

### ShoulderOffset

```csharp
public float ShoulderOffset { get; set; }
```

Sideways distance from the pivot while exploring.

### AimShoulderOffset

```csharp
public float AimShoulderOffset { get; set; }
```

Sideways distance from the pivot while aiming.

### AimDistance

```csharp
public float AimDistance { get; set; }
```

Distance behind the pivot while aiming. [`ThirdPersonCameraBase.Distance`](/reference/smoke-camera/thirdpersoncamerabase/) applies while exploring.

### AimVerticalFovRadians

```csharp
public float AimVerticalFovRadians { get; set; }
```

Vertical field of view in radians while aiming.

### AimSensitivityScale

```csharp
public float AimSensitivityScale { get; set; }
```

Multiplier for look input while fully aiming.

### ShoulderSwapSharpness

```csharp
public float ShoulderSwapSharpness { get; set; }
```

Rate of the shoulder swap blend. Higher values are faster.

### CollisionRadius

```csharp
public float CollisionRadius { get; set; }
```

Radius kept clear around the camera. Keep it larger than the distance to the near plane corners.

### CollisionRecoverySharpness

```csharp
public float CollisionRecoverySharpness { get; set; }
```

Rate at which the camera eases back out after an obstruction. Pulling in is immediate.

### CollisionMask

```csharp
public CollisionLayer CollisionMask { get; set; }
```

Layers that block the camera.

### Pose

```csharp
public CameraPose Pose { get; }
```

The pose computed by the last [`OverShoulderCameraController.Update`](/reference/smoke-camera/overshouldercameracontroller/), also after [`OverShoulderCameraController.Reset`](/reference/smoke-camera/overshouldercameracontroller/). Before the first update, the unobstructed pose at the world origin.

## Methods

### SwapShoulder()

```csharp
public void SwapShoulder()
```

Moves the view to the other shoulder.

### Reset()

```csharp
public void Reset()
```

Returns to exploring on the right shoulder. [`OverShoulderCameraController.Pose`](/reference/smoke-camera/overshouldercameracontroller/) keeps the last view until the next update, which starts without easing, as after a teleport.

### Update(float, Vector3, ICollisionQueries?)

```csharp
public void Update(float deltaSeconds, Vector3 anchorPosition, ICollisionQueries? collision = null)
```

Advances the transitions and places the camera around `anchorPosition` without allocating.

- `deltaSeconds`: Elapsed time in seconds.
- `anchorPosition`: The character position given to [`ThirdPersonCameraBase.ComputePivot`](/reference/smoke-camera/thirdpersoncamerabase/). Keep the resulting pivot farther than [`OverShoulderCameraController.CollisionRadius`](/reference/smoke-camera/overshouldercameracontroller/) from geometry, or the camera closes in on it.
- `collision`: World that blocks the camera, or null to skip collision.

### GetCamera()

```csharp
public Camera3D GetCamera()
```

The camera for [`OverShoulderCameraController.Pose`](/reference/smoke-camera/overshouldercameracontroller/), with near and far planes at 0.1 and 500 units.

### ComputeLocalOffset()

```csharp
protected override Vector3 ComputeLocalOffset()
```

Camera-local (Right, Up, Forward) offset added to the pivot (e.g. over-the-shoulder offset).

### ComputeDesiredDistance()

```csharp
protected override float ComputeDesiredDistance()
```

Override to change the distance before collision, for example while aiming. The default is [`ThirdPersonCameraBase.Distance`](/reference/smoke-camera/thirdpersoncamerabase/).

### ComputeVerticalFovRadians()

```csharp
protected override float ComputeVerticalFovRadians()
```

Override to change the field of view in radians. The default is [`ThirdPersonCameraBase.DefaultVerticalFovRadians`](/reference/smoke-camera/thirdpersoncamerabase/).

### ComputeLookSensitivityScale()

```csharp
protected override float ComputeLookSensitivityScale()
```

Override to scale look input, for example while aiming. The default is 1.

### ResolveCollisionDistance(Vector3, Vector3, float)

```csharp
protected override float ResolveCollisionDistance(Vector3 pivot, Vector3 desiredEye, float desiredDistance)
```

Override to clamp boom length against physics geometry (raycast/sphere sweep).

## Inherited members

- From [`ThirdPersonCameraBase`](/reference/smoke-camera/thirdpersoncamerabase/): `ApplyLookDelta`, `ApplyZoomDelta`, `ApplyZoomScale`, `ComputeOrbitForward`, `UpdateBoomReach`, `ComputePose`, `ComputePivot`, `Yaw`, `Pitch`, `Distance`, `MinPitch`, `MaxPitch`, `MinDistance`, `MaxDistance`, `MouseSensitivity`, `InvertMouseY`, `LookRadiansPerPixel`, `DefaultVerticalFovRadians`

## Related types

[`CameraPose`](/reference/smoke-camera/camerapose/), [`ThirdPersonCameraBase`](/reference/smoke-camera/thirdpersoncamerabase/), [`Camera3D`](/reference/smoke-mathematics/camera3d/), [`CollisionLayer`](/reference/smoke-physics/collisionlayer/), [`ICollisionQueries`](/reference/smoke-physics/icollisionqueries/)
