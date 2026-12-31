---
title: "CameraShakeOffset"
description: "Additive translational and angular shake offset produced by CameraTrauma."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Camera`](/reference/smoke-camera/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Camera/CameraTrauma.cs)

Additive translational and angular shake offset produced by [`CameraTrauma`](/reference/smoke-camera/cameratrauma/).

```csharp
public readonly struct CameraShakeOffset : IEquatable<CameraShakeOffset>
```

## Constructors

### CameraShakeOffset(Vector3, float, float, float)

```csharp
public CameraShakeOffset(Vector3 Translation, float PitchRadians, float YawRadians, float RollRadians)
```

Additive translational and angular shake offset produced by [`CameraTrauma`](/reference/smoke-camera/cameratrauma/).

## Properties

```csharp
public Vector3 Translation { get; init; }
public float PitchRadians { get; init; }
public float YawRadians { get; init; }
public float RollRadians { get; init; }
```

## Operators

```csharp
public static bool operator !=(CameraShakeOffset left, CameraShakeOffset right)
public static bool operator ==(CameraShakeOffset left, CameraShakeOffset right)
```
