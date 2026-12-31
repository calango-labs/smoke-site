---
title: "CharacterVisualBatch<THandle>"
description: "Tracks visibility for a single-instance character attachment batch."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/CharacterVisualSubmission.cs)

Tracks visibility for a single-instance character attachment batch.

```csharp
public struct CharacterVisualBatch<THandle> where THandle : struct
```

## Constructors

### CharacterVisualBatch(THandle)

```csharp
public CharacterVisualBatch(THandle id)
```

Tracks visibility for a single-instance character attachment batch.

## Fields

```csharp
public readonly THandle Id
```

## Properties

```csharp
public readonly bool Visible { get; }
```
