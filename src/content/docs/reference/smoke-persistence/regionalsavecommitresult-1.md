---
title: "RegionalSaveCommitResult<TRegionKey>"
description: "Summary returned after committing a RegionalDeltaSnapshot<TRegionKey, TEntityPayload, TEventPayload>."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Persistence`](/reference/smoke-persistence/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Persistence/RegionalDeltaSaveStore.cs)

Summary returned after committing a [`RegionalDeltaSnapshot<TRegionKey, TEntityPayload, TEventPayload>`](/reference/smoke-persistence/regionaldeltasnapshot-3/).

```csharp
public sealed class RegionalSaveCommitResult<TRegionKey> where TRegionKey : notnull
```

## Constructors

```csharp
public RegionalSaveCommitResult(ulong commitGeneration, IReadOnlyList<TRegionKey> writtenRegions, IReadOnlyList<TRegionKey> preservedRegions, IReadOnlyList<TRegionKey> removedRegions)
```

## Properties

```csharp
public ulong CommitGeneration { get; }
public IReadOnlyList<TRegionKey> WrittenRegions { get; }
public IReadOnlyList<TRegionKey> PreservedRegions { get; }
public IReadOnlyList<TRegionKey> RemovedRegions { get; }
```
