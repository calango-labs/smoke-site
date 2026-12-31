---
title: "DialogueChoice"
description: "Authored dialogue branch option referencing a target node (-1 terminates the conversation)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Narrative`](/reference/smoke-narrative/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Narrative/DialogueRunner.cs)

Authored dialogue branch option referencing a target node (-1 terminates the conversation).

```csharp
public readonly struct DialogueChoice : IEquatable<DialogueChoice>
```

## Constructors

### DialogueChoice(int, uint, NarrativeCondition, NarrativeEffect)

```csharp
public DialogueChoice(int TargetNodeIndex, uint TextKeyCode, NarrativeCondition Condition = default, NarrativeEffect Effect = default)
```

Authored dialogue branch option referencing a target node (-1 terminates the conversation).

## Properties

```csharp
public int TargetNodeIndex { get; init; }
public uint TextKeyCode { get; init; }
public NarrativeCondition Condition { get; init; }
public NarrativeEffect Effect { get; init; }
```

## Operators

```csharp
public static bool operator !=(DialogueChoice left, DialogueChoice right)
public static bool operator ==(DialogueChoice left, DialogueChoice right)
```

## Related types

[`NarrativeCondition`](/reference/smoke-narrative/narrativecondition/), [`NarrativeEffect`](/reference/smoke-narrative/narrativeeffect/)
