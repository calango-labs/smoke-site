---
title: "AvoidanceAgent"
description: "Snapshot of an agent participating in local horizontal crowd avoidance."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/LocalAvoidanceSolver.cs)

Snapshot of an agent participating in local horizontal crowd avoidance.

```csharp
public readonly struct AvoidanceAgent : IEquatable<AvoidanceAgent>
```

## Constructors

### AvoidanceAgent(Vector3, Vector3, float, float)

```csharp
public AvoidanceAgent(Vector3 Position, Vector3 Velocity, float Radius, float MaxSpeed)
```

Snapshot of an agent participating in local horizontal crowd avoidance.

## Properties

```csharp
public Vector3 Position { get; init; }
public Vector3 Velocity { get; init; }
public float Radius { get; init; }
public float MaxSpeed { get; init; }
```

## Operators

```csharp
public static bool operator !=(AvoidanceAgent left, AvoidanceAgent right)
public static bool operator ==(AvoidanceAgent left, AvoidanceAgent right)
```
