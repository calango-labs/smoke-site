---
title: "BarkCandidate"
description: "Situational vocalization candidate evaluated by BarkSelector."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Narrative`](/reference/smoke-narrative/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Narrative/BarkSelector.cs)

Situational vocalization candidate evaluated by [`BarkSelector`](/reference/smoke-narrative/barkselector/).

```csharp
public readonly struct BarkCandidate : IEquatable<BarkCandidate>
```

## Constructors

### BarkCandidate(uint, uint, byte, float, NarrativeCondition)

```csharp
public BarkCandidate(uint BarkId, uint CategoryCode, byte Priority, float CooldownSeconds, NarrativeCondition Condition = default)
```

Situational vocalization candidate evaluated by [`BarkSelector`](/reference/smoke-narrative/barkselector/).

## Properties

```csharp
public uint BarkId { get; init; }
public uint CategoryCode { get; init; }
public byte Priority { get; init; }
public float CooldownSeconds { get; init; }
public NarrativeCondition Condition { get; init; }
```

## Operators

```csharp
public static bool operator !=(BarkCandidate left, BarkCandidate right)
public static bool operator ==(BarkCandidate left, BarkCandidate right)
```

## Related types

[`NarrativeCondition`](/reference/smoke-narrative/narrativecondition/)
