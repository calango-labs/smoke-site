---
title: "ChaseCameraFraming"
description: "Where the driving camera orbits and how wide it sees for one frame."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Camera`](/reference/smoke-camera/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Camera/VehicleChaseCamera.cs)

Where the driving camera orbits and how wide it sees for one frame.

```csharp
public readonly struct ChaseCameraFraming : IEquatable<ChaseCameraFraming>
```

## Constructors

### ChaseCameraFraming(Vector3, float, float)

```csharp
public ChaseCameraFraming(Vector3 Pivot, float Distance, float VerticalFovRadians)
```

Where the driving camera orbits and how wide it sees for one frame.

- `Pivot`: Point the camera orbits and looks through, above and ahead of the vehicle.
- `Distance`: Boom length from `Pivot` back to the eye.
- `VerticalFovRadians`: Vertical field of view.

## Properties

### Pivot

```csharp
public Vector3 Pivot { get; init; }
```

Point the camera orbits and looks through, above and ahead of the vehicle.

### Distance

```csharp
public float Distance { get; init; }
```

Boom length from `Pivot` back to the eye.

### VerticalFovRadians

```csharp
public float VerticalFovRadians { get; init; }
```

Vertical field of view.

## Operators

```csharp
public static bool operator !=(ChaseCameraFraming left, ChaseCameraFraming right)
public static bool operator ==(ChaseCameraFraming left, ChaseCameraFraming right)
```
