---
title: "RegionalSaveLoadResult<TRegionKey>"
description: "Summary returned after loading a regional delta save into live simulation state."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Persistence`](/reference/smoke-persistence/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Persistence/RegionalDeltaSaveStore.cs)

Summary returned after loading a regional delta save into live simulation state.

```csharp
public sealed class RegionalSaveLoadResult<TRegionKey> where TRegionKey : notnull
```

## Constructors

```csharp
public RegionalSaveLoadResult(ulong commitGeneration, bool recoveredFromBackup, int loadedRegionCount, int loadedEntityCount, int loadedEventCount, int loadedTombstoneCount, IReadOnlyList<TRegionKey> loadedRegions)
```

## Properties

```csharp
public ulong CommitGeneration { get; }
public bool RecoveredFromBackup { get; }
public int LoadedRegionCount { get; }
public int LoadedEntityCount { get; }
public int LoadedEventCount { get; }
public int LoadedTombstoneCount { get; }
public IReadOnlyList<TRegionKey> LoadedRegions { get; }
```
