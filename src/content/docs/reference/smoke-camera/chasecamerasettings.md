---
title: "ChaseCameraSettings"
description: "Tuning for VehicleChaseCamera."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Camera`](/reference/smoke-camera/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Camera/ChaseCameraSettings.cs)

Tuning for [`VehicleChaseCamera`](/reference/smoke-camera/vehiclechasecamera/). The defaults are open-world street driving; a racing game typically raises [`ChaseCameraSettings.FullFramingSpeedMetersPerSecond`](/reference/smoke-camera/chasecamerasettings/) and the fast distance and field of view. Start from [`ChaseCameraSettings.Default`](/reference/smoke-camera/chasecamerasettings/) or `new()`: `default(ChaseCameraSettings)` is all zeros.

```csharp
public readonly struct ChaseCameraSettings : IEquatable<ChaseCameraSettings>
```

## Constructors

```csharp
public ChaseCameraSettings()
```

## Properties

### FullFramingSpeedMetersPerSecond

```csharp
public float FullFramingSpeedMetersPerSecond { get; init; }
```

Speed at which the speed-dependent framing reaches its far setting.

### PivotHeightMeters

```csharp
public float PivotHeightMeters { get; init; }
```

Height of the orbit pivot above the vehicle.

### FastFovGainRadians

```csharp
public float FastFovGainRadians { get; init; }
```

Field of view added at full framing speed.

### ForwardFollowSpeedMetersPerSecond

```csharp
public float ForwardFollowSpeedMetersPerSecond { get; init; }
```

Forward speed above which the camera swings to trail the vehicle.

Signatures without a description:

```csharp
public static ChaseCameraSettings Default { get; }
public float RestLookAheadMeters { get; init; }
public float FastLookAheadMeters { get; init; }
public float RestDistanceMeters { get; init; }
public float FastDistanceMeters { get; init; }
public float BaseVerticalFovRadians { get; init; }
public float ReverseFollowSpeedMetersPerSecond { get; init; }
public float ReverseFollowDelaySeconds { get; init; }
public float ForwardResumeSpeedMetersPerSecond { get; init; }
public float ForwardSmoothSeconds { get; init; }
public float ReverseSmoothSeconds { get; init; }
```

## Operators

```csharp
public static bool operator !=(ChaseCameraSettings left, ChaseCameraSettings right)
public static bool operator ==(ChaseCameraSettings left, ChaseCameraSettings right)
```
