---
title: "BarkSelector"
description: "Allocation-free situational bark selector enforcing per-speaker/category cooldowns and blackboard preconditions."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Narrative`](/reference/smoke-narrative/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Narrative/BarkSelector.cs)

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
