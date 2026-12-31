---
title: "CharacterVisualBatch<THandle>"
description: "Tracks visibility for a single-instance character attachment batch."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Characters/CharacterVisualSubmission.cs)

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
