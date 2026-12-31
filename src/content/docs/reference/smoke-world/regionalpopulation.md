---
title: "RegionalPopulation"
description: "Tracks regional population totals combining abstract aggregated headcounts with individually active PersistentEntityId members."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/RegionalPopulation.cs)

Tracks regional population totals combining abstract aggregated headcounts with individually active [`PersistentEntityId`](/reference/smoke-world/persistententityid/) members.

Invariant: For every region `r`, `this[r] == AggregateCount(r) + ActiveCount(r)`. Active individuals are explicitly included in the regional total and conversions between aggregate and active representations conserve the total atomically.

Owned by a single simulation thread; opt-in per instance with no global state.

```csharp
public sealed class RegionalPopulation
```

## Constructors

```csharp
public RegionalPopulation(int regionCount)
```

## Properties

### Count

```csharp
public int Count { get; }
```

Number of tracked regions.

### this\[int\]

```csharp
public int this[int region] { get; }
```

Total population in `region` ([`RegionalPopulation.AggregateCount`](/reference/smoke-world/regionalpopulation/) + [`RegionalPopulation.ActiveCount`](/reference/smoke-world/regionalpopulation/)).

### TotalAggregateCount

```csharp
public long TotalAggregateCount { get; }
```

Total aggregated (non-materialized) population across all regions.

### TotalActiveCount

```csharp
public long TotalActiveCount { get; }
```

Total individually active population across all regions.

### TotalCount

```csharp
public long TotalCount { get; }
```

Total population across all regions ([`RegionalPopulation.TotalAggregateCount`](/reference/smoke-world/regionalpopulation/) + [`RegionalPopulation.TotalActiveCount`](/reference/smoke-world/regionalpopulation/)).

## Methods

### AggregateCount(int)

```csharp
public int AggregateCount(int region)
```

Returns the aggregated (non-materialized) headcount in `region`.

### ActiveCount(int)

```csharp
public int ActiveCount(int region)
```

Returns the individually active headcount in `region`.

### Clear()

```csharp
public void Clear()
```

Clears all aggregate counts and active member records.

### Add(int, int)

```csharp
public void Add(int region, int members)
```

Adds `members` to the aggregate count of `region`.

### Move(int, int, int)

```csharp
public void Move(int source, int destination, int members)
```

Moves `members` from `source` to `destination` aggregate counts.

### TryAddAggregate(int, int)

```csharp
public RegionalPopulationStatus TryAddAggregate(int region, int members)
```

Atomically adds `members` to the aggregate count of `region`.

### TryRemoveAggregate(int, int)

```csharp
public RegionalPopulationStatus TryRemoveAggregate(int region, int members)
```

Atomically removes `members` from the aggregate count of `region`.

### TryTransferAggregate(int, int, int)

```csharp
public RegionalPopulationStatus TryTransferAggregate(int source, int destination, int members)
```

Atomically transfers `members` from `source` aggregate count to `destination` aggregate count, conserving total population.

### TrySplitAggregate(int, ReadOnlySpan&lt;int>, ReadOnlySpan&lt;int>)

```csharp
public RegionalPopulationStatus TrySplitAggregate(int source, ReadOnlySpan<int> destinations, ReadOnlySpan<int> counts)
```

Atomically splits aggregate members from `source` across `destinations` according to caller-supplied `counts`. If any entry is invalid, causes overflow, or exceeds available aggregate population, no region is modified.

### TryMergeAggregate(ReadOnlySpan&lt;int>, int, ReadOnlySpan&lt;int>)

```csharp
public RegionalPopulationStatus TryMergeAggregate(ReadOnlySpan<int> sources, int destination, ReadOnlySpan<int> counts)
```

Atomically merges aggregate members from `sources` into `destination` according to caller-supplied `counts`. If any source has insufficient aggregate count or the destination would overflow, no region is modified.

### TryActivate&lt;TPosition>(int, int, ReadOnlySpan&lt;TPosition>, Func&lt;int, TPosition, PersistentEntityId>, Action&lt;PersistentEntityId>?, out int)

```csharp
public RegionalPopulationStatus TryActivate<TPosition>(int region, int requestedCount, ReadOnlySpan<TPosition> eligiblePositions, Func<int, TPosition, PersistentEntityId> spawnActive, Action<PersistentEntityId>? rollbackActive, out int activatedCount)
```

Converts up to `requestedCount` aggregate members in `region` into individually active entities using caller-supplied `eligiblePositions` and spawn callback. Supports partial activation when fewer eligible positions than `requestedCount` are provided. Rolls back all spawned entities and preserves original counts if any spawn fails or throws.

### TryDeactivate(PersistentEntityId, out int)

```csharp
public RegionalPopulationStatus TryDeactivate(PersistentEntityId id, out int region)
```

Converts an individually active entity back into an aggregated member in its current region, conserving the region's total population.

### TryTransferActive(PersistentEntityId, int)

```csharp
public RegionalPopulationStatus TryTransferActive(PersistentEntityId id, int destinationRegion)
```

Transfers an individually active entity from its current region to `destinationRegion`, conserving total population across regions.

### TryRegisterActive(PersistentEntityId, int)

```csharp
public RegionalPopulationStatus TryRegisterActive(PersistentEntityId id, int region)
```

Registers an existing individually active entity directly into `region` (for example when restoring persisted active individuals).

### TryRemoveActive(PersistentEntityId, out int)

```csharp
public RegionalPopulationStatus TryRemoveActive(PersistentEntityId id, out int region)
```

Permanently removes an individually active entity from tracking, reducing the region's total population by one.

### TryGetActiveRegion(PersistentEntityId, out int)

```csharp
public bool TryGetActiveRegion(PersistentEntityId id, out int region)
```

Queries the region currently owning an individually active entity.

### CopyActiveIds(int, Span&lt;PersistentEntityId>)

```csharp
public int CopyActiveIds(int region, Span<PersistentEntityId> destination)
```

Copies all active [`PersistentEntityId`](/reference/smoke-world/persistententityid/) values owned by `region` into `destination`.

### CopyAggregateCounts(Span&lt;int>)

```csharp
public void CopyAggregateCounts(Span<int> destination)
```

Copies per-region aggregate counts into `destination` for persistence.

### TryRestoreAggregateCounts(ReadOnlySpan&lt;int>)

```csharp
public RegionalPopulationStatus TryRestoreAggregateCounts(ReadOnlySpan<int> aggregateCounts)
```

Atomically restores per-region aggregate counts without disturbing active individuals.

## Related types

[`PersistentEntityId`](/reference/smoke-world/persistententityid/), [`RegionalPopulationStatus`](/reference/smoke-world/regionalpopulationstatus/)
