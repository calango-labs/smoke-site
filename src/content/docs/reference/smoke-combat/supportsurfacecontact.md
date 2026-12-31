---
title: "SupportSurfaceContact"
description: "Contact details for a held object resting on rigid horizontal cover."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/SupportSurfaceQuery.cs)

Contact details for a held object resting on rigid horizontal cover.

```csharp
public readonly struct SupportSurfaceContact : IEquatable<SupportSurfaceContact>
```

## Constructors

### SupportSurfaceContact(bool, Vector3, Vector3, float, bool)

```csharp
public SupportSurfaceContact(bool IsBraced, Vector3 SupportPoint, Vector3 SupportNormal, float DistanceMeters, bool IsDynamicSupport)
```

Contact details for a held object resting on rigid horizontal cover.

## Properties

```csharp
public bool IsBraced { get; init; }
public Vector3 SupportPoint { get; init; }
public Vector3 SupportNormal { get; init; }
public float DistanceMeters { get; init; }
public bool IsDynamicSupport { get; init; }
public static SupportSurfaceContact None { get; }
```

## Operators

```csharp
public static bool operator !=(SupportSurfaceContact left, SupportSurfaceContact right)
public static bool operator ==(SupportSurfaceContact left, SupportSurfaceContact right)
```
