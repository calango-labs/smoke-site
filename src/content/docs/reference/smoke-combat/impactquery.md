---
title: "ImpactQuery"
description: "Parameters for a directional impact query."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/ImpactResolution.cs)

Parameters for a directional impact query.

```csharp
public readonly struct ImpactQuery : IEquatable<ImpactQuery>
```

## Constructors

### ImpactQuery(Vector3, Vector3, float, long, float, float)

```csharp
public ImpactQuery(Vector3 Origin, Vector3 Direction, float MaxDistance, long InstigatorTargetId, float BaseMagnitude, float BasePostureImpulse)
```

Parameters for a directional impact query.

## Properties

```csharp
public Vector3 Origin { get; init; }
public Vector3 Direction { get; init; }
public float MaxDistance { get; init; }
public long InstigatorTargetId { get; init; }
public float BaseMagnitude { get; init; }
public float BasePostureImpulse { get; init; }
```

## Operators

```csharp
public static bool operator !=(ImpactQuery left, ImpactQuery right)
public static bool operator ==(ImpactQuery left, ImpactQuery right)
```
