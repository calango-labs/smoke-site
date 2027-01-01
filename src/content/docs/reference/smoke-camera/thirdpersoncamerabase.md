---
title: "ThirdPersonCameraBase"
description: "Extensible third-person orbit/spring-arm camera base class."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Camera`](/reference/smoke-camera/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Camera/ThirdPersonCameraBase.cs)

Extensible third-person orbit/spring-arm camera base class. Games subclass and override only the framing or collision rules that differ ([`ThirdPersonCameraBase.ComputePivot`](/reference/smoke-camera/thirdpersoncamerabase/), [`ThirdPersonCameraBase.ComputeLocalOffset`](/reference/smoke-camera/thirdpersoncamerabase/), [`ThirdPersonCameraBase.ComputeDesiredDistance`](/reference/smoke-camera/thirdpersoncamerabase/), [`ThirdPersonCameraBase.ResolveCollisionDistance`](/reference/smoke-camera/thirdpersoncamerabase/), [`ThirdPersonCameraBase.ComputeVerticalFovRadians`](/reference/smoke-camera/thirdpersoncamerabase/), [`ThirdPersonCameraBase.ComputeLookSensitivityScale`](/reference/smoke-camera/thirdpersoncamerabase/)).

```csharp
public class ThirdPersonCameraBase
```

## Constructors

```csharp
public ThirdPersonCameraBase()
```

## Properties

### Yaw

```csharp
public float Yaw { get; set; }
```

Horizontal angle in radians. Zero looks toward -Z, and positive values turn left.

### Pitch

```csharp
public float Pitch { get; set; }
```

Vertical angle in radians. Positive values look up. Setting it directly skips the pitch limits.

### Distance

```csharp
public float Distance { get; set; }
```

Desired distance from the pivot in world units. Setting it directly skips the distance limits.

### MinPitch

```csharp
public float MinPitch { get; set; }
```

Lowest pitch in radians that [`ThirdPersonCameraBase.ApplyLookDelta`](/reference/smoke-camera/thirdpersoncamerabase/) can reach.

### MaxPitch

```csharp
public float MaxPitch { get; set; }
```

Highest pitch in radians that [`ThirdPersonCameraBase.ApplyLookDelta`](/reference/smoke-camera/thirdpersoncamerabase/) can reach.

### MinDistance

```csharp
public float MinDistance { get; set; }
```

Shortest distance that zoom input can reach.

### MaxDistance

```csharp
public float MaxDistance { get; set; }
```

Longest distance that zoom input can reach.

### MouseSensitivity

```csharp
public float MouseSensitivity { get; set; }
```

User-facing multiplier for [`ThirdPersonCameraBase.LookRadiansPerPixel`](/reference/smoke-camera/thirdpersoncamerabase/).

### InvertMouseY

```csharp
public bool InvertMouseY { get; set; }
```

Whether to reverse vertical look input.

### LookRadiansPerPixel

```csharp
public float LookRadiansPerPixel { get; set; }
```

Rotation in radians for one unit of look input, before [`ThirdPersonCameraBase.MouseSensitivity`](/reference/smoke-camera/thirdpersoncamerabase/).

### DefaultVerticalFovRadians

```csharp
public float DefaultVerticalFovRadians { get; set; }
```

Vertical field of view in radians, unless [`ThirdPersonCameraBase.ComputeVerticalFovRadians`](/reference/smoke-camera/thirdpersoncamerabase/) is overridden.

## Methods

### ApplyLookDelta(float, float)

```csharp
public void ApplyLookDelta(float deltaX, float deltaY)
```

Rotates the camera from pointer or stick input and clamps the pitch. Ignores input that is not finite.

- `deltaX`: Horizontal input in pixels. Positive values turn right.
- `deltaY`: Vertical input in pixels. Positive values look up unless [`ThirdPersonCameraBase.InvertMouseY`](/reference/smoke-camera/thirdpersoncamerabase/) is set.

### ApplyZoomDelta(float)

```csharp
public void ApplyZoomDelta(float delta)
```

Adds `delta` world units to the distance within its limits. Negative values move closer.

### ApplyZoomScale(float)

```csharp
protected void ApplyZoomScale(float scale)
```

Multiplies the distance by `scale` within its limits.

### ComputeOrbitForward(float, float)

```csharp
protected static Vector3 ComputeOrbitForward(float yaw, float pitch)
```

Computes a normalized orbit direction with positive pitch looking up.

### UpdateBoomReach(float, float, float, float)

```csharp
protected static float UpdateBoomReach(float currentReach, float clearReach, float extensionRate, float deltaSeconds)
```

Retracts immediately against an obstacle and damps extension as clearance returns.

### ComputePose(Vector3)

```csharp
public CameraPose ComputePose(Vector3 anchorPosition)
```

Computes the camera pose around `anchorPosition` without allocating.

### ComputeLookSensitivityScale()

```csharp
protected virtual float ComputeLookSensitivityScale()
```

Override to scale look input, for example while aiming. The default is 1.

### ComputePivot(Vector3)

```csharp
protected virtual Vector3 ComputePivot(Vector3 anchorPosition)
```

Override to choose the point the camera orbits. The default is 1.55 units above the anchor.

### ComputeLocalOffset()

```csharp
protected virtual Vector3 ComputeLocalOffset()
```

Camera-local (Right, Up, Forward) offset added to the pivot (e.g. over-the-shoulder offset).

### ComputeDesiredDistance()

```csharp
protected virtual float ComputeDesiredDistance()
```

Override to change the distance before collision, for example while aiming. The default is [`ThirdPersonCameraBase.Distance`](/reference/smoke-camera/thirdpersoncamerabase/).

### ComputeVerticalFovRadians()

```csharp
protected virtual float ComputeVerticalFovRadians()
```

Override to change the field of view in radians. The default is [`ThirdPersonCameraBase.DefaultVerticalFovRadians`](/reference/smoke-camera/thirdpersoncamerabase/).

### ResolveCollisionDistance(Vector3, Vector3, float)

```csharp
protected virtual float ResolveCollisionDistance(Vector3 pivot, Vector3 desiredEye, float desiredDistance)
```

Override to clamp boom length against physics geometry (raycast/sphere sweep).

## Related types

[`CameraPose`](/reference/smoke-camera/camerapose/)
