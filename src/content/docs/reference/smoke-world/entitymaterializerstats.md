---
title: "EntityMaterializerStats"
description: "Point-in-time counters for entity materialization lifecycle activity."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/EntityMaterializer.cs)

Point-in-time counters for entity materialization lifecycle activity.

```csharp
public readonly struct EntityMaterializerStats : IEquatable<EntityMaterializerStats>
```

## Constructors

### EntityMaterializerStats(int, int, int, int, int, int, int, int, int, int, int, int)

```csharp
public EntityMaterializerStats(int QueuedCount, int InFlightLoadCount, int ReadyToPublishCount, int MaterializedCount, int FailedCount, int RetiredLoadCount, int PublishCount, int DematerializeCount, int CancellationCount, int StaleCompletionCount, int PrepareFailureCount, int PublishFailureCount)
```

Point-in-time counters for entity materialization lifecycle activity.

## Properties

```csharp
public int QueuedCount { get; init; }
public int InFlightLoadCount { get; init; }
public int ReadyToPublishCount { get; init; }
public int MaterializedCount { get; init; }
public int FailedCount { get; init; }
public int RetiredLoadCount { get; init; }
public int PublishCount { get; init; }
public int DematerializeCount { get; init; }
public int CancellationCount { get; init; }
public int StaleCompletionCount { get; init; }
public int PrepareFailureCount { get; init; }
public int PublishFailureCount { get; init; }
```

## Operators

```csharp
public static bool operator !=(EntityMaterializerStats left, EntityMaterializerStats right)
public static bool operator ==(EntityMaterializerStats left, EntityMaterializerStats right)
```
