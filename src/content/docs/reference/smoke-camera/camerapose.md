---
title: "CameraPose"
description: "Computed camera pose for a single frame."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Camera`](/reference/smoke-camera/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Camera/ThirdPersonCameraBase.cs)

Computed camera pose for a single frame.

```csharp
public readonly struct CameraPose : IEquatable<CameraPose>
```

## Constructors

### CameraPose(Vector3, Vector3, Vector3, float)

```csharp
public CameraPose(Vector3 Position, Vector3 Target, Vector3 Forward, float VerticalFovRadians)
```

Computed camera pose for a single frame.

## Properties

```csharp
public Vector3 Position { get; init; }
public Vector3 Target { get; init; }
public Vector3 Forward { get; init; }
public float VerticalFovRadians { get; init; }
```

## Operators

```csharp
public static bool operator !=(CameraPose left, CameraPose right)
public static bool operator ==(CameraPose left, CameraPose right)
```
