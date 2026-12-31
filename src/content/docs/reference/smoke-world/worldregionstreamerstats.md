---
title: "WorldRegionStreamerStats"
description: "Public struct in Smoke.World."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/WorldRegionStreamer.cs)

```csharp
public readonly struct WorldRegionStreamerStats : IEquatable<WorldRegionStreamerStats>
```

## Constructors

```csharp
public WorldRegionStreamerStats(int ResidentCount, int InFlightLoadCount, int PendingPublishCount, long AccountedBytes, int PeakResidentCount, int PeakInFlightCount, long PeakAccountedBytes, int ActivationCount, int EvictionCount, int CancellationCount, int StaleCompletionCount, int LoadFailureCount, int RetryCount)
```

## Properties

```csharp
public int ResidentCount { get; init; }
public int InFlightLoadCount { get; init; }
public int PendingPublishCount { get; init; }
public long AccountedBytes { get; init; }
public int PeakResidentCount { get; init; }
public int PeakInFlightCount { get; init; }
public long PeakAccountedBytes { get; init; }
public int ActivationCount { get; init; }
public int EvictionCount { get; init; }
public int CancellationCount { get; init; }
public int StaleCompletionCount { get; init; }
public int LoadFailureCount { get; init; }
public int RetryCount { get; init; }
```

## Operators

```csharp
public static bool operator !=(WorldRegionStreamerStats left, WorldRegionStreamerStats right)
public static bool operator ==(WorldRegionStreamerStats left, WorldRegionStreamerStats right)
```
