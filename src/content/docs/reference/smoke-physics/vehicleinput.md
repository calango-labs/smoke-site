---
title: "VehicleInput"
description: "Public struct in Smoke.Physics."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/VehicleSettings.cs)

```csharp
public readonly struct VehicleInput : IEquatable<VehicleInput>
```

## Constructors

```csharp
public VehicleInput(float Throttle, float Steer, float Brake = 0, bool Handbrake = false)
```

## Properties

```csharp
public float Throttle { get; init; }
public float Steer { get; init; }
public float Brake { get; init; }
public bool Handbrake { get; init; }
```

## Operators

```csharp
public static bool operator !=(VehicleInput left, VehicleInput right)
public static bool operator ==(VehicleInput left, VehicleInput right)
```
