---
title: "AnimationSubsystemInspection"
description: "Public class in Smoke.Inspection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/SubsystemInspection.cs)

```csharp
public sealed record AnimationSubsystemInspection : IEquatable<AnimationSubsystemInspection>
```

## Constructors

```csharp
public AnimationSubsystemInspection(bool Available, string? UnavailableReason, IReadOnlyList<AnimationEntityInspection> Entities)
```

## Properties

```csharp
public bool Available { get; init; }
public string? UnavailableReason { get; init; }
public IReadOnlyList<AnimationEntityInspection> Entities { get; init; }
```

## Operators

```csharp
public static bool operator !=(AnimationSubsystemInspection? left, AnimationSubsystemInspection? right)
public static bool operator ==(AnimationSubsystemInspection? left, AnimationSubsystemInspection? right)
```

## Related types

[`AnimationEntityInspection`](/reference/smoke-inspection/animationentityinspection/)
