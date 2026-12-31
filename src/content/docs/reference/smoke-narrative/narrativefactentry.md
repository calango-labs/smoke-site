---
title: "NarrativeFactEntry"
description: "Single persisted entry inside NarrativeBlackboard."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Narrative`](/reference/smoke-narrative/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Narrative/NarrativeBlackboard.cs)

Single persisted entry inside [`NarrativeBlackboard`](/reference/smoke-narrative/narrativeblackboard/).

```csharp
public readonly struct NarrativeFactEntry : IEquatable<NarrativeFactEntry>
```

## Constructors

### NarrativeFactEntry(NarrativeFactId, int)

```csharp
public NarrativeFactEntry(NarrativeFactId FactId, int Value)
```

Single persisted entry inside [`NarrativeBlackboard`](/reference/smoke-narrative/narrativeblackboard/).

## Properties

```csharp
public NarrativeFactId FactId { get; init; }
public int Value { get; init; }
```

## Operators

```csharp
public static bool operator !=(NarrativeFactEntry left, NarrativeFactEntry right)
public static bool operator ==(NarrativeFactEntry left, NarrativeFactEntry right)
```

## Related types

[`NarrativeFactId`](/reference/smoke-narrative/narrativefactid/)
