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
public VehicleWheelState(bool isGrounded, float compressionRatio, float suspensionLength, float steerAngleRadians, float spinAngleRadians, Vector3 hubWorldPosition, Vector3 contactPoint, Vector3 contactNormal)
```

## Properties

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
