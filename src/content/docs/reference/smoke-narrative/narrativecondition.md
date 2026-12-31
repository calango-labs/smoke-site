---
title: "NarrativeCondition"
description: "Blackboard precondition evaluated before exposing a dialogue choice or bark."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Narrative`](/reference/smoke-narrative/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Narrative/DialogueRunner.cs)

Blackboard precondition evaluated before exposing a dialogue choice or bark.

```csharp
public readonly struct NarrativeCondition : IEquatable<NarrativeCondition>
```

## Constructors

### NarrativeCondition(NarrativeFactId, int, int)

```csharp
public NarrativeCondition(NarrativeFactId FactId, int MinValue = 1, int MaxValue = 2147483647)
```

Blackboard precondition evaluated before exposing a dialogue choice or bark.

## Properties

```csharp
public NarrativeFactId FactId { get; init; }
public int MinValue { get; init; }
public int MaxValue { get; init; }
public bool IsNone { get; }
```

## Methods

```csharp
public bool IsSatisfied(in NarrativeBlackboard blackboard)
```

## Operators

```csharp
public static bool operator !=(NarrativeCondition left, NarrativeCondition right)
public static bool operator ==(NarrativeCondition left, NarrativeCondition right)
```

## Related types

[`NarrativeBlackboard`](/reference/smoke-narrative/narrativeblackboard/), [`NarrativeFactId`](/reference/smoke-narrative/narrativefactid/)
