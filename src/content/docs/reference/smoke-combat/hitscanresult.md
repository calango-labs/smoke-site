---
title: "HitscanResult"
description: "Public struct in Smoke.Combat."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Combat/Hitscan.cs)

```csharp
public readonly struct HitscanResult : IEquatable<HitscanResult>
```

## Constructors

```csharp
public HitscanResult(Vector3 Direction, Vector3 EndPoint, bool Hit, PhysicsRayHit Contact)
```

## Properties

```csharp
public Vector3 Direction { get; init; }
public Vector3 EndPoint { get; init; }
public bool Hit { get; init; }
public PhysicsRayHit Contact { get; init; }
```

## Operators

```csharp
public static bool operator !=(HitscanResult left, HitscanResult right)
public static bool operator ==(HitscanResult left, HitscanResult right)
```

## Related types

[`PhysicsRayHit`](/reference/smoke-physics/physicsrayhit/)
