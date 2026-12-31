---
title: "NarrativeBlackboard"
description: "Fixed-capacity, zero-allocation narrative state store for ethical decisions, community alliances, character deaths, and story milestones."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Narrative`](/reference/smoke-narrative/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Narrative/NarrativeBlackboard.cs)

Fixed-capacity, zero-allocation narrative state store for ethical decisions, community alliances, character deaths, and story milestones.

```csharp
public struct NarrativeBlackboard
```

## Fields

```csharp
public const int MaxFacts = 128
```

## Properties

```csharp
public readonly int Count { get; }
```

## Methods

```csharp
public bool Set(NarrativeFactId factId, int value)
public readonly bool TryGet(NarrativeFactId factId, out int value)
public readonly int GetOrDefault(NarrativeFactId factId, int defaultValue = 0)
public readonly bool HasFlag(NarrativeFactId factId)
public bool Increment(NarrativeFactId factId, int delta = 1)
public void Clear()
public readonly int CopyFacts(Span<NarrativeFactEntry> destination)
public void Restore(ReadOnlySpan<NarrativeFactEntry> savedFacts)
```

## Related types

[`NarrativeFactEntry`](/reference/smoke-narrative/narrativefactentry/), [`NarrativeFactId`](/reference/smoke-narrative/narrativefactid/)
