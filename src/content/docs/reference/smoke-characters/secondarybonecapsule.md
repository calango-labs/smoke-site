---
title: "SecondaryBoneCapsule"
description: "Capsule collider used to deflect secondary cloth/strap bones away from body limbs."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Characters/SecondaryBoneChain.cs)

Capsule collider used to deflect secondary cloth/strap bones away from body limbs.

```csharp
public readonly struct SecondaryBoneCapsule : IEquatable<SecondaryBoneCapsule>
```

## Constructors

### SecondaryBoneCapsule(Vector3, Vector3, float)

```csharp
public SecondaryBoneCapsule(Vector3 PointA, Vector3 PointB, float Radius)
```

Capsule collider used to deflect secondary cloth/strap bones away from body limbs.

## Properties

```csharp
public Vector3 PointA { get; init; }
public Vector3 PointB { get; init; }
public float Radius { get; init; }
```

## Operators

```csharp
public static bool operator !=(SecondaryBoneCapsule left, SecondaryBoneCapsule right)
public static bool operator ==(SecondaryBoneCapsule left, SecondaryBoneCapsule right)
```
