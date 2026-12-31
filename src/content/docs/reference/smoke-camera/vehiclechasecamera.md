---
title: "VehicleChaseCamera"
description: "Third-person chase framing for driving, following the conventions of open-world driving games: the camera looks at a point ahead of the vehicle rather than at the vehicle, so the vehicle sits in the lower part of the screen and the road ahead stays visible; the look-ahead, boom length and field of v"
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Camera`](/reference/smoke-camera/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Camera/VehicleChaseCamera.cs)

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

### Frame(Vector3, Vector3, float)

```csharp
public static ChaseCameraFraming Frame(Vector3 anchor, Vector3 cameraForward, float speedMetersPerSecond)
```

- `anchor`: Drawn vehicle position.
- `cameraForward`: Camera look direction; only its horizontal heading places the look-ahead.
- `speedMetersPerSecond`: Vehicle speed, already smoothed by the caller to avoid jitter.

### ResolveFollow(float, float, float, ref ChaseFollowState)

```csharp
public static ChaseFollowTarget ResolveFollow(float vehicleYaw, float forwardSpeedMetersPerSecond, float deltaSeconds, ref ChaseFollowState state)
```

Chooses where the chase camera swings. Moving forward it trails the vehicle as before. A sustained reverse turns it to look along the direction of travel, behind the vehicle, so the driver sees where the vehicle goes; it keeps that view while the vehicle stops between manoeuvres and returns over the bonnet once the vehicle drives forward.

- `vehicleYaw`: Heading of the vehicle's nose (radians).
- `forwardSpeedMetersPerSecond`: Signed speed along the nose; negative while reversing.

Signatures without a description:

```csharp
public static float ClampPitch(float pitchRadians)
```

## Related types

[`ChaseCameraFraming`](/reference/smoke-camera/chasecameraframing/), [`ChaseFollowState`](/reference/smoke-camera/chasefollowstate/), [`ChaseFollowTarget`](/reference/smoke-camera/chasefollowtarget/)
