---
title: "VehicleChaseCamera"
description: "Third-person chase framing for driving, following the conventions of open-world driving games: the camera looks at a point ahead of the vehicle rather than at the vehicle, so the vehicle sits in the lower part of the screen and the road ahead stays visible; the look-ahead, boom length and field of v"
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Camera`](/reference/smoke-camera/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Camera/VehicleChaseCamera.cs)

Third-person chase framing for driving, following the conventions of open-world driving games: the camera looks at a point ahead of the vehicle rather than at the vehicle, so the vehicle sits in the lower part of the screen and the road ahead stays visible; the look-ahead, boom length and field of view grow with speed to show more road and convey speed; and driving keeps its own pitch range, which never looks up from road level and recentres when the player stops steering the camera.

```csharp
public static class VehicleChaseCamera
```

## Fields

### DefaultPitchRadians

```csharp
public const float DefaultPitchRadians = 0.24
```

Pitch the camera settles to while driving (about 14 degrees down).

### MinPitchRadians

```csharp
public const float MinPitchRadians = 0.06
```

The player can look down at the road or up to near level, never up from road level.

### RecenterDelaySeconds

```csharp
public const float RecenterDelaySeconds = 1.2
```

Seconds without camera input before the pitch drifts back to [`VehicleChaseCamera.DefaultPitchRadians`](/reference/smoke-camera/vehiclechasecamera/).

### FullFramingSpeedMetersPerSecond

```csharp
public const float FullFramingSpeedMetersPerSecond = 25
```

Speed at which the speed-dependent framing reaches its far setting.

### MinEyeAboveTerrainMeters

```csharp
public const float MinEyeAboveTerrainMeters = 1.1
```

Lowest eye height above the terrain, so the camera never scrapes the road.

### ReverseFollowSpeedMetersPerSecond

```csharp
public const float ReverseFollowSpeedMetersPerSecond = 2
```

Reverse speed above which a sustained reverse turns the camera toward the direction of travel.

### ReverseFollowDelaySeconds

```csharp
public const float ReverseFollowDelaySeconds = 0.5
```

How long the reverse must last before the camera turns, so a short shunt does not swing it.

### ForwardResumeSpeedMetersPerSecond

```csharp
public const float ForwardResumeSpeedMetersPerSecond = 0.8
```

Forward speed that hands the camera back to the bonnet view after a reverse.

Signatures without a description:

```csharp
public const float MaxPitchRadians = 0.62
public const float BaseVerticalFovRadians = 1.0899948
```

## Methods

### Frame(Vector3, Vector3, float, ChaseCameraSettings?, Vector3?)

```csharp
public static ChaseCameraFraming Frame(Vector3 anchor, Vector3 cameraForward, float speedMetersPerSecond, ChaseCameraSettings? settings = null, Vector3? up = null)
```

- `anchor`: Drawn vehicle position.
- `cameraForward`: Camera look direction; only its heading in the ground plane places the look-ahead.
- `speedMetersPerSecond`: Vehicle speed, already smoothed by the caller to avoid jitter.
- `settings`: Tuning; null uses [`ChaseCameraSettings.Default`](/reference/smoke-camera/chasecamerasettings/).
- `up`: Unit normal of the ground plane, for loops and banked tracks (for example `CourseSample.Up`); null is world up.

### CreateCamera(in ChaseCameraFraming, Vector3, Vector3, float, float, float)

```csharp
public static Camera3D CreateCamera(in ChaseCameraFraming framing, Vector3 forward, Vector3 up, float pitchRadians = 0.24, float nearPlane = 0.1, float farPlane = 500)
```

Builds the chase camera for a framing on a tilted or inverted road: the eye trails `forward` (projected onto the plane of `up`) at `pitchRadians` above that plane. On level ground with world up, [`Camera3D.CreateOrbit`](/reference/smoke-mathematics/camera3d/) is equivalent.

### ResolveFollow(float, float, float, ref ChaseFollowState, ChaseCameraSettings?)

```csharp
public static ChaseFollowTarget ResolveFollow(float vehicleYaw, float forwardSpeedMetersPerSecond, float deltaSeconds, ref ChaseFollowState state, ChaseCameraSettings? settings = null)
```

Chooses where the chase camera swings. Moving forward it trails the vehicle as before. A sustained reverse turns it to look along the direction of travel, behind the vehicle, so the driver sees where the vehicle goes; it keeps that view while the vehicle stops between manoeuvres and returns over the bonnet once the vehicle drives forward.

- `vehicleYaw`: Heading of the vehicle's nose (radians).
- `forwardSpeedMetersPerSecond`: Signed speed along the nose; negative while reversing.
- `settings`: Tuning; null uses [`ChaseCameraSettings.Default`](/reference/smoke-camera/chasecamerasettings/).

Signatures without a description:

```csharp
public static float ClampPitch(float pitchRadians)
```

## Related types

[`ChaseCameraFraming`](/reference/smoke-camera/chasecameraframing/), [`ChaseCameraSettings`](/reference/smoke-camera/chasecamerasettings/), [`ChaseFollowState`](/reference/smoke-camera/chasefollowstate/), [`ChaseFollowTarget`](/reference/smoke-camera/chasefollowtarget/), [`Camera3D`](/reference/smoke-mathematics/camera3d/)
