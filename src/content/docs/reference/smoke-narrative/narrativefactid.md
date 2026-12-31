---
title: "NarrativeFactId"
description: "Stable, reflection-free 32-bit FNV-1a identifier for a narrative fact or ethical choice."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Narrative`](/reference/smoke-narrative/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Narrative/NarrativeBlackboard.cs)

Stable, reflection-free 32-bit FNV-1a identifier for a narrative fact or ethical choice.

```csharp
public readonly struct NarrativeFactId : IEquatable<NarrativeFactId>
```

## Constructors

### NarrativeFactId(uint)

```csharp
public NarrativeFactId(uint Value)
```

Stable, reflection-free 32-bit FNV-1a identifier for a narrative fact or ethical choice.

## Properties

```csharp
public uint Value { get; init; }
public bool IsValid { get; }
```

## Methods

```csharp
public static NarrativeFactId FromName(ReadOnlySpan<char> name)
```

## Operators

```csharp
public static bool operator !=(NarrativeFactId left, NarrativeFactId right)
public static bool operator ==(NarrativeFactId left, NarrativeFactId right)
```
