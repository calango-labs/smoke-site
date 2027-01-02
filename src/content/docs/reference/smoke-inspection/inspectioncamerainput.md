---
title: "InspectionCameraInput"
description: "Caller-supplied camera state and optional observed viewport dimensions."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/InspectionContracts.cs)

Caller-supplied camera state and optional observed viewport dimensions.

```csharp
public readonly struct InspectionCameraInput : IEquatable<InspectionCameraInput>
```

## Constructors

### InspectionCameraInput(Camera3D, InspectionViewport?)

```csharp
public InspectionCameraInput(Camera3D Camera, InspectionViewport? Viewport = null)
```

Caller-supplied camera state and optional observed viewport dimensions.

## Properties

```csharp
public Camera3D Camera { get; init; }
public InspectionViewport? Viewport { get; init; }
```

## Methods

### FromFollowCamera(FollowCameraController, InspectionViewport?)

```csharp
public static InspectionCameraInput FromFollowCamera(FollowCameraController controller, InspectionViewport? viewport = null)
```

Reads a [`FollowCameraController`](/reference/smoke-camera/followcameracontroller/) pose without mutating the controller.

## Operators

```csharp
public static bool operator !=(InspectionCameraInput left, InspectionCameraInput right)
public static bool operator ==(InspectionCameraInput left, InspectionCameraInput right)
```

## Related types

[`FollowCameraController`](/reference/smoke-camera/followcameracontroller/), [`InspectionViewport`](/reference/smoke-inspection/inspectionviewport/), [`Camera3D`](/reference/smoke-mathematics/camera3d/)
