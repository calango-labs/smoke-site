---
title: "VehicleWheelState"
description: "Per-wheel suspension, contact, steering, and spin telemetry."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/VehicleSettings.cs)

Per-wheel suspension, contact, steering, and spin telemetry.

```csharp
public readonly struct VehicleWheelState
```

## Constructors

```csharp
public VehicleWheelState(bool isGrounded, float compressionRatio, float suspensionLength, float steerAngleRadians, float spinAngleRadians, Vector3 hubWorldPosition, Vector3 contactPoint, Vector3 contactNormal, uint surfaceTag = 0)
```

## Properties

### SurfaceTag

```csharp
public uint SurfaceTag { get; }
```

The [`PhysicsRayHit.SurfaceTag`](/reference/smoke-physics/physicsrayhit/) under the wheel, zero when untagged or airborne. Map it to [`VehicleWheelCondition.GripScale`](/reference/smoke-physics/vehiclewheelcondition/) for the next step.

Signatures without a description:

```csharp
public bool IsGrounded { get; }
public float CompressionRatio { get; }
public float SuspensionLength { get; }
public float SteerAngleRadians { get; }
public float SpinAngleRadians { get; }
public Vector3 HubWorldPosition { get; }
public Vector3 ContactPoint { get; }
public Vector3 ContactNormal { get; }
```
