---
title: "FollowCameraController"
description: "Follows a scene entity with a fixed yaw, pitch and distance."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Camera`](/reference/smoke-camera/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Camera/FollowCameraController.cs)

Follows a scene entity with a fixed yaw, pitch and distance.

```csharp
public sealed class FollowCameraController : ThirdPersonCameraBase
```

## Constructors

### FollowCameraController()

```csharp
public FollowCameraController()
```

Creates a camera 7 units from its target, looking slightly down.

## Properties

### TargetOffset

```csharp
public Vector3 TargetOffset { get; set; }
```

A world-space offset from the target to the point the camera looks at.

## Methods

### Follow(Entity)

```csharp
public void Follow(Entity target)
```

Sets the entity to follow. The camera tracks it without smoothing. Until then, it follows the world origin.

### ComputePivot(Vector3)

```csharp
protected override Vector3 ComputePivot(Vector3 anchorPosition)
```

Override to choose the point the camera orbits. The default is 1.55 units above the anchor.

### GetCamera()

```csharp
public Camera3D GetCamera()
```

Computes the camera for the current target position, with near and far planes at 0.1 and 500 units.

## Inherited members

- From [`ThirdPersonCameraBase`](/reference/smoke-camera/thirdpersoncamerabase/): `ApplyLookDelta`, `ApplyZoomDelta`, `ComputePose`, `Yaw`, `Pitch`, `Distance`, `MinPitch`, `MaxPitch`, `MinDistance`, `MaxDistance`, `MouseSensitivity`, `InvertMouseY`, `LookRadiansPerPixel`, `DefaultVerticalFovRadians`

## Related types

[`ThirdPersonCameraBase`](/reference/smoke-camera/thirdpersoncamerabase/), [`Entity`](/reference/smoke-hosting/entity/), [`Camera3D`](/reference/smoke-mathematics/camera3d/)
