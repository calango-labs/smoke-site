---
title: "Camera3D"
description: "Portable orbit/follow and free-look 3D camera math matching Smoke's row-vector, [0, 1] Vulkan depth conventions."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Mathematics`](/reference/smoke-mathematics/), assembly `Smoke.Mathematics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Mathematics/Camera3D.cs)

Portable orbit/follow and free-look 3D camera math matching Smoke's row-vector, \[0, 1\] Vulkan depth conventions.

```csharp
public readonly struct Camera3D : IEquatable<Camera3D>
```

## Constructors

### Camera3D(Vector3, Vector3, Vector3, float, float, float)

```csharp
public Camera3D(Vector3 Eye, Vector3 Target, Vector3 Up, float VerticalFovRadians, float NearPlane, float FarPlane)
```

Portable orbit/follow and free-look 3D camera math matching Smoke's row-vector, \[0, 1\] Vulkan depth conventions.

## Properties

```csharp
public Vector3 Eye { get; init; }
public Vector3 Target { get; init; }
public Vector3 Up { get; init; }
public float VerticalFovRadians { get; init; }
public float NearPlane { get; init; }
public float FarPlane { get; init; }
```

## Methods

### ComputeOrbitOffset(float, float, float)

```csharp
public static Vector3 ComputeOrbitOffset(float yaw, float pitch, float distance)
```

Computes the spherical eye offset from yaw, pitch and distance around the origin.

### ComputeOrbitEye(Vector3, float, float, float)

```csharp
public static Vector3 ComputeOrbitEye(Vector3 target, float yaw, float pitch, float distance)
```

Computes the world-space eye position of an orbit or follow camera.

### CreateOrbit(Vector3, float, float, float, float, float, float)

```csharp
public static Camera3D CreateOrbit(Vector3 target, float yaw, float pitch, float distance, float verticalFovRadians = 1.0899948, float nearPlane = 0.1, float farPlane = 200)
```

Creates a standard orbit/follow camera using the default viewport vertical FOV (~62.5°).

### ComputeBasis(out Vector3, out Vector3, out Vector3)

```csharp
public void ComputeBasis(out Vector3 right, out Vector3 up, out Vector3 forward)
```

Computes an orthonormal (Right, Up, Forward) basis in world space, guarding vertical singularities.

### CreateViewMatrix()

```csharp
public Matrix4x4 CreateViewMatrix()
```

Builds a row-vector view matrix where +X is right, +Y is up, and +Z is forward.

### CreateVulkanProjectionMatrix(float)

```csharp
public Matrix4x4 CreateVulkanProjectionMatrix(float aspect)
```

Builds a row-vector Vulkan perspective projection matrix with Y-down clip space and depth in \[0, 1\].

### CreateVulkanViewProjection(float)

```csharp
public Matrix4x4 CreateVulkanViewProjection(float aspect)
```

Builds the combined row-vector world-to-clip matrix for Vulkan.

### ProjectGroundMovement(Vector2, float)

```csharp
public static Vector2 ProjectGroundMovement(Vector2 input, float cameraYaw)
```

Projects 2D ground input (X = strafe right, Y = move forward) into world XZ motion relative to camera yaw.

## Operators

```csharp
public static bool operator !=(Camera3D left, Camera3D right)
public static bool operator ==(Camera3D left, Camera3D right)
```
