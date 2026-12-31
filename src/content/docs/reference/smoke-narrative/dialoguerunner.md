---
title: "DialogueRunner"
description: "Deterministic, zero-allocation dialogue state machine executing over caller-supplied node/choice tables and mutating NarrativeBlackboard without string allocations."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Narrative`](/reference/smoke-narrative/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Narrative/DialogueRunner.cs)

Deterministic, zero-allocation dialogue state machine executing over caller-supplied node/choice tables and mutating [`NarrativeBlackboard`](/reference/smoke-narrative/narrativeblackboard/) without string allocations.

```csharp
public struct DialogueRunner
```

## Properties

```csharp
public readonly int CurrentNodeIndex { get; }
public readonly bool IsActive { get; }
```

## Methods

```csharp
public bool Start(int rootNodeIndex, ReadOnlySpan<DialogueNode> nodes, ref NarrativeBlackboard blackboard)
public readonly int CollectAvailableChoices(ReadOnlySpan<DialogueNode> nodes, ReadOnlySpan<DialogueChoice> choices, in NarrativeBlackboard blackboard, Span<int> destination)
public bool TrySelectChoice(int choiceIndex, ReadOnlySpan<DialogueNode> nodes, ReadOnlySpan<DialogueChoice> choices, ref NarrativeBlackboard blackboard)
public void End()
```

## Related types

[`DialogueChoice`](/reference/smoke-narrative/dialoguechoice/), [`DialogueNode`](/reference/smoke-narrative/dialoguenode/), [`NarrativeBlackboard`](/reference/smoke-narrative/narrativeblackboard/)
