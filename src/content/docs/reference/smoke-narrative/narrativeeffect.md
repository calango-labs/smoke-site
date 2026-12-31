---
title: "NarrativeEffect"
description: "Blackboard mutation applied when entering a dialogue node or selecting a choice."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Narrative`](/reference/smoke-narrative/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Narrative/DialogueRunner.cs)

Blackboard mutation applied when entering a dialogue node or selecting a choice.

```csharp
public readonly struct NarrativeEffect : IEquatable<NarrativeEffect>
```

## Constructors

### NarrativeEffect(NarrativeFactId, int, bool)

```csharp
public NarrativeEffect(NarrativeFactId FactId, int Value = 1, bool IsDelta = false)
```

Blackboard mutation applied when entering a dialogue node or selecting a choice.

## Properties

```csharp
public NarrativeFactId FactId { get; init; }
public int Value { get; init; }
public bool IsDelta { get; init; }
```

## Methods

```csharp
public void Apply(ref NarrativeBlackboard blackboard)
```

## Operators

```csharp
public static bool operator !=(NarrativeEffect left, NarrativeEffect right)
public static bool operator ==(NarrativeEffect left, NarrativeEffect right)
```

## Related types

[`NarrativeBlackboard`](/reference/smoke-narrative/narrativeblackboard/), [`NarrativeFactId`](/reference/smoke-narrative/narrativefactid/)
