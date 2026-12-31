---
title: "WorldRegionStreamer<TPayload>"
description: "Explicit opt-in 3D region streamer with hysteresis, residency/concurrency/publish/memory budgets, generation-guarded stale-completion rejection, owner-thread publication/unpublication, and zero steady-state allocations when the interest set is stable."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/WorldRegionStreamer.cs)

Explicit opt-in 3D region streamer with hysteresis, residency/concurrency/publish/memory budgets, generation-guarded stale-completion rejection, owner-thread publication/unpublication, and zero steady-state allocations when the interest set is stable.

```csharp
public sealed class WorldRegionStreamer<TPayload> : IAsyncDisposable where TPayload : class
```

## Constructors

```csharp
public WorldRegionStreamer(IReadOnlyList<WorldRegionDescriptor> regions, Func<WorldRegionDescriptor, ulong, CancellationToken, Task<TPayload>> loadAsync, Action<WorldRegionDescriptor, TPayload> publishOnOwnerThread, Action<WorldRegionDescriptor, TPayload> unpublishOnOwnerThread, Action<TPayload> disposePayload, WorldRegionStreamerOptions? options = null)
```

## Properties

```csharp
public WorldRegionStreamerStats Stats { get; }
```

## Methods

### RequestRetry(string)

```csharp
public void RequestRetry(string regionId)
```

Explicitly resets a failed region so it may be retried on the next update.

### Update(Vector3)

```csharp
public void Update(Vector3 interestPosition)
```

Advances streaming on the owner thread: collects completed worker loads, enforces budgets and hysteresis, starts bounded background loads, and publishes at most `MaxPublishPerUpdate` ready regions. Zero managed allocations when interest and state are stable.

Signatures without a description:

```csharp
public WorldRegionState GetState(string regionId)
public TPayload? GetResidentPayload(string regionId)
public bool IsResident(string regionId)
public ValueTask DisposeAsync()
```

## Related types

[`WorldRegionDescriptor`](/reference/smoke-world/worldregiondescriptor/), [`WorldRegionState`](/reference/smoke-world/worldregionstate/), [`WorldRegionStreamerOptions`](/reference/smoke-world/worldregionstreameroptions/), [`WorldRegionStreamerStats`](/reference/smoke-world/worldregionstreamerstats/)
