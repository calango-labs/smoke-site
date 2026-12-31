---
title: "DiagnosticCameraController"
description: "Allocation-free runtime diagnostic camera controller supporting free-fly inspection (composing an optional FreeLookController) and top-down orthographic inspection with adjustable elevation/zoom."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Camera`](/reference/smoke-camera/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Camera/DiagnosticCameraController.cs)

Allocation-free runtime diagnostic camera controller supporting free-fly inspection (composing an optional [`FreeLookController`](/reference/smoke-camera/freelookcontroller/)) and top-down orthographic inspection with adjustable elevation/zoom.

```csharp
public sealed class DiagnosticCameraController
```

## Constructors

```csharp
public DiagnosticCameraController(ThirdPersonCameraBase? thirdPersonCamera = null)
```

## Fields

```csharp
public const float DefaultMoveSpeedMetersPerSecond = 18
public const float DefaultFastMultiplier = 3
public const float DefaultOrthoHeightMeters = 80
public const float MinOrthoHeightMeters = 10
public const float MaxOrthoHeightMeters = 400
```

## Properties

```csharp
public DiagnosticCameraMode Mode { get; }
public DiagnosticOverlayFlags Overlays { get; }
public bool IsActive { get; }
public Vector3 Eye { get; }
public float Yaw { get; }
public float Pitch { get; }
public float OrthoHeightMeters { get; }
public float MoveSpeedMetersPerSecond { get; set; }
```

## Methods

### CycleMode(in Camera3D)

```csharp
public DiagnosticCameraMode CycleMode(in Camera3D seedCamera)
```

Cycles [`DiagnosticCameraMode`](/reference/smoke-camera/diagnosticcameramode/) through Disabled -> FreeFly -> OrthographicTopDown -> Disabled.

### SetMode(DiagnosticCameraMode, in Camera3D)

```csharp
public void SetMode(DiagnosticCameraMode mode, in Camera3D seedCamera)
```

Activates a specific diagnostic mode, seeding initial pose from `seedCamera` when entering from Disabled.

### Step(Vector2, float, float, bool, bool)

```csharp
public void Step(Vector2 moveInput, float verticalInput, float deltaSeconds, bool fastMove = false, bool freeLookHeld = false)
```

Advances the active diagnostic camera position without heap allocations.

### BuildCamera(in Camera3D)

```csharp
public Camera3D BuildCamera(in Camera3D baseCamera)
```

Builds a renderable [`Camera3D`](/reference/smoke-mathematics/camera3d/) matching the active diagnostic mode, or returns `baseCamera`.

### BuildOrthographicViewProjection(float, float, float)

```csharp
public Matrix4x4 BuildOrthographicViewProjection(float aspect, float nearPlane = 0.5, float farPlane = 1000)
```

Builds a true row-vector orthographic view-projection matrix matching Vulkan \[0, 1\] depth.

Signatures without a description:

```csharp
public void ToggleOverlay(DiagnosticOverlayFlags flag)
public void SetOverlays(DiagnosticOverlayFlags flags)
public void ApplyLookDelta(float deltaYawRadians, float deltaPitchRadians)
public void ZoomOrtho(float zoomSteps)
```

## Related types

[`DiagnosticCameraMode`](/reference/smoke-camera/diagnosticcameramode/), [`DiagnosticOverlayFlags`](/reference/smoke-camera/diagnosticoverlayflags/), [`ThirdPersonCameraBase`](/reference/smoke-camera/thirdpersoncamerabase/), [`Camera3D`](/reference/smoke-mathematics/camera3d/)
