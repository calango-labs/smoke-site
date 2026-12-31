---
title: "DialogueNode"
description: "Single dialogue node referencing a contiguous slice of DialogueChoice entries."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Narrative`](/reference/smoke-narrative/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Narrative/DialogueRunner.cs)

Single dialogue node referencing a contiguous slice of [`DialogueChoice`](/reference/smoke-narrative/dialoguechoice/) entries.

```csharp
public readonly struct DialogueNode : IEquatable<DialogueNode>
```

## Constructors

### DialogueNode(uint, uint, int, int, NarrativeEffect)

```csharp
public DialogueNode(uint SpeakerCode, uint TextKeyCode, int FirstChoiceIndex, int ChoiceCount, NarrativeEffect OnEnterEffect = default)
```

Single dialogue node referencing a contiguous slice of [`DialogueChoice`](/reference/smoke-narrative/dialoguechoice/) entries.

## Properties

```csharp
public uint SpeakerCode { get; init; }
public uint TextKeyCode { get; init; }
public int FirstChoiceIndex { get; init; }
public int ChoiceCount { get; init; }
public NarrativeEffect OnEnterEffect { get; init; }
```

## Operators

```csharp
public static bool operator !=(DialogueNode left, DialogueNode right)
public static bool operator ==(DialogueNode left, DialogueNode right)
```

## Related types

[`NarrativeEffect`](/reference/smoke-narrative/narrativeeffect/)
