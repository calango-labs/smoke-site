---
title: "ImpactReactionResponse"
description: "Directional reaction and posture interrupt summary for consumer feedback."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/ImpactResolution.cs)

Directional reaction and posture interrupt summary for consumer feedback.

```csharp
public readonly struct ImpactReactionResponse : IEquatable<ImpactReactionResponse>
```

## Constructors

### ImpactReactionResponse(ImpactDirectionQuadrant, bool, float, float)

```csharp
public ImpactReactionResponse(ImpactDirectionQuadrant Quadrant, bool PostureBroken, float BuildupRatio, float AppliedPostureImpulse)
```

Directional reaction and posture interrupt summary for consumer feedback.

## Properties

```csharp
public ImpactDirectionQuadrant Quadrant { get; init; }
public bool PostureBroken { get; init; }
public float BuildupRatio { get; init; }
public float AppliedPostureImpulse { get; init; }
```

## Operators

```csharp
public static bool operator !=(ImpactReactionResponse left, ImpactReactionResponse right)
public static bool operator ==(ImpactReactionResponse left, ImpactReactionResponse right)
```

## Related types

[`ImpactDirectionQuadrant`](/reference/smoke-combat/impactdirectionquadrant/)
