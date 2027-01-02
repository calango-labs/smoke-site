---
title: "PhysicsSubsystemInspection"
description: "Public class in Smoke.Inspection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/SubsystemInspection.cs)

```csharp
public sealed record PhysicsSubsystemInspection : IEquatable<PhysicsSubsystemInspection>
```

## Constructors

```csharp
public PhysicsSubsystemInspection(bool Available, string? UnavailableReason, IReadOnlyList<PhysicsBodyInspection> Bodies)
```

## Properties

```csharp
public bool Available { get; init; }
public string? UnavailableReason { get; init; }
public IReadOnlyList<PhysicsBodyInspection> Bodies { get; init; }
```

## Operators

```csharp
public static bool operator !=(PhysicsSubsystemInspection? left, PhysicsSubsystemInspection? right)
public static bool operator ==(PhysicsSubsystemInspection? left, PhysicsSubsystemInspection? right)
```

## Related types

[`PhysicsBodyInspection`](/reference/smoke-inspection/physicsbodyinspection/)
