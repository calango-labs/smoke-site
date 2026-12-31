---
title: "AsyncPipelineCompilationTracker"
description: "Allocation-free state tracker for cache-probed asynchronous pipeline compilation, guarding against stale generation completions across swapchain or pipeline recreation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/AsyncPipelineCompilation.cs)

Allocation-free state tracker for cache-probed asynchronous pipeline compilation, guarding against stale generation completions across swapchain or pipeline recreation.

```csharp
public sealed class AsyncPipelineCompilationTracker
```

## Constructors

```csharp
public AsyncPipelineCompilationTracker()
```

## Fields

```csharp
public const int SlotCount = 19
```

## Properties

```csharp
public int CurrentGeneration { get; }
public bool HasPendingWork { get; }
```

## Methods

### BeginGeneration()

```csharp
public int BeginGeneration()
```

Advances the generation counter and clears all slot states and counters for a new pipeline build.

### InvalidateGeneration()

```csharp
public int InvalidateGeneration()
```

Advances the generation counter to reject any still-queued completions without resetting slot counters.

Signatures without a description:

```csharp
public void MarkCacheHit(AsyncPipelineSlot slot)
public void MarkQueued(AsyncPipelineSlot slot)
public bool TryComplete(int generation, AsyncPipelineSlot slot)
public bool TryFail(int generation, AsyncPipelineSlot slot)
public void RecordFallbackDraw()
public AsyncPipelineState GetState(AsyncPipelineSlot slot)
public bool IsReady(AsyncPipelineSlot slot)
public AsyncPipelineCompilationStats Snapshot(bool supported)
```

## Related types

[`AsyncPipelineCompilationStats`](/reference/smoke-graphics-abstractions/asyncpipelinecompilationstats/), [`AsyncPipelineSlot`](/reference/smoke-graphics-abstractions/asyncpipelineslot/), [`AsyncPipelineState`](/reference/smoke-graphics-abstractions/asyncpipelinestate/)
