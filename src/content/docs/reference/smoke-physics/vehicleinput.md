---
title: "VehicleInput"
description: "Public struct in Smoke.Physics."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/VehicleSettings.cs)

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
