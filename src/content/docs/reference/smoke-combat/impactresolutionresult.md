---
title: "ImpactResolutionResult"
description: "Resolved impact contact produced by ImpactResolver."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/ImpactResolution.cs)

Resolved impact contact produced by [`ImpactResolver`](/reference/smoke-combat/impactresolver/).

```csharp
public readonly struct ImpactResolutionResult : IEquatable<ImpactResolutionResult>
```

## Constructors

### ImpactResolutionResult(long, int, int, float, Vector3, Vector3, Vector3, float, float)

```csharp
public ImpactResolutionResult(long TargetId, int RegionId, int MaterialId, float Distance, Vector3 Point, Vector3 Normal, Vector3 IncomingDirection, float ResolvedMagnitude, float ResolvedPostureImpulse)
```

Resolved impact contact produced by [`ImpactResolver`](/reference/smoke-combat/impactresolver/).

## Properties

```csharp
public long TargetId { get; init; }
public int RegionId { get; init; }
public int MaterialId { get; init; }
public float Distance { get; init; }
public Vector3 Point { get; init; }
public Vector3 Normal { get; init; }
public Vector3 IncomingDirection { get; init; }
public float ResolvedMagnitude { get; init; }
public float ResolvedPostureImpulse { get; init; }
```

## Operators

```csharp
public static bool operator !=(ImpactResolutionResult left, ImpactResolutionResult right)
public static bool operator ==(ImpactResolutionResult left, ImpactResolutionResult right)
```
