---
title: "SkinnedMeshAssembler"
description: "Collects visible mesh subsets in input order, then assembles them outside pose evaluation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/SkinnedMeshAssembler.cs)

Collects visible mesh subsets in input order, then assembles them outside pose evaluation.

```csharp
public sealed class SkinnedMeshAssembler
```

## Constructors

### SkinnedMeshAssembler(int)

```csharp
public SkinnedMeshAssembler(int capacity)
```

Collects visible mesh subsets in input order, then assembles them outside pose evaluation.

## Methods

```csharp
public void Add(in SkinnedMeshPart part, ulong hiddenRegions = 0)
public SkinnedMeshData Assemble(string name)
```

## Related types

[`SkinnedMeshPart`](/reference/smoke-characters/skinnedmeshpart/), [`SkinnedMeshData`](/reference/smoke-graphics-abstractions/skinnedmeshdata/)
