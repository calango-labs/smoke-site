---
title: "AnimationEntityInspection"
description: "Public class in Smoke.Inspection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/SubsystemInspection.cs)

```csharp
public sealed record AnimationEntityInspection : IEquatable<AnimationEntityInspection>
```

## Constructors

```csharp
public AnimationEntityInspection(string EntityId, bool Available, string? UnavailableReason, string? ClipName, float? ClipTimeSeconds, bool InTransition, string? TransitionTargetClip, float? TransitionWeight, IReadOnlyList<AnimationJointInspection> Joints)
```

## Properties

```csharp
public string EntityId { get; init; }
public bool Available { get; init; }
public string? UnavailableReason { get; init; }
public string? ClipName { get; init; }
public float? ClipTimeSeconds { get; init; }
public bool InTransition { get; init; }
public string? TransitionTargetClip { get; init; }
public float? TransitionWeight { get; init; }
public IReadOnlyList<AnimationJointInspection> Joints { get; init; }
```

## Operators

```csharp
public static bool operator !=(AnimationEntityInspection? left, AnimationEntityInspection? right)
public static bool operator ==(AnimationEntityInspection? left, AnimationEntityInspection? right)
```

## Related types

[`AnimationJointInspection`](/reference/smoke-inspection/animationjointinspection/)
