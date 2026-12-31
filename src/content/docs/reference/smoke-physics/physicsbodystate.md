---
title: "PhysicsBodyState"
description: "Public struct in Smoke.Physics."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/PhysicsBodyState.cs)

```csharp
public readonly struct PhysicsBodyState : IEquatable<PhysicsBodyState>
```

## Constructors

```csharp
public PhysicsBodyState(Vector3 Position, Quaternion Orientation, Vector3 LinearVelocity, Vector3 AngularVelocity)
```

## Properties

```csharp
public Vector3 Position { get; init; }
public Quaternion Orientation { get; init; }
public Vector3 LinearVelocity { get; init; }
public Vector3 AngularVelocity { get; init; }
```

## Operators

```csharp
public static bool operator !=(PhysicsBodyState left, PhysicsBodyState right)
public static bool operator ==(PhysicsBodyState left, PhysicsBodyState right)
```
