---
title: "BarkSelector"
description: "Allocation-free situational bark selector enforcing per-speaker/category cooldowns and blackboard preconditions."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Narrative`](/reference/smoke-narrative/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Narrative/BarkSelector.cs)

Allocation-free situational bark selector enforcing per-speaker/category cooldowns and blackboard preconditions.

```csharp
public struct BarkSelector
```

## Fields

```csharp
public const int MaxCooldownEntries = 32
```

## Methods

```csharp
public void StepCooldowns(float deltaSeconds)
public readonly bool IsOnCooldown(uint speakerId, uint categoryCode)
public bool TrySelect(uint speakerId, ReadOnlySpan<BarkCandidate> candidates, in NarrativeBlackboard blackboard, out uint selectedBarkId)
public void Reset()
```

## Related types

[`BarkCandidate`](/reference/smoke-narrative/barkcandidate/), [`NarrativeBlackboard`](/reference/smoke-narrative/narrativeblackboard/)
