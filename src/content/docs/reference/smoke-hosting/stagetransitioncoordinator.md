---
title: "StageTransitionCoordinator"
description: "Coordinates stage transition requests, off-tick scene preparation, validation, frame-boundary atomic commit, and source cleanup over StageCatalog and SceneResidencyController."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/StageTransitionCoordinator.cs)

Coordinates stage transition requests, off-tick scene preparation, validation, frame-boundary atomic commit, and source cleanup over [`StageCatalog`](/reference/smoke-hosting/stagecatalog/) and [`SceneResidencyController`](/reference/smoke-hosting/sceneresidencycontroller/).

```csharp
public sealed class StageTransitionCoordinator
```

## Constructors

```csharp
public StageTransitionCoordinator(StageCatalog catalog, SceneResidencyController residency, GameEventBus? eventBus = null, Func<string, bool>? hasFlag = null)
```

## Properties

### LastFailure

```csharp
public Exception? LastFailure { get; }
```

Includes source cleanup errors even when the destination was committed successfully.

Signatures without a description:

```csharp
public StageCatalog Catalog { get; }
public SceneResidencyController Residency { get; }
public string? CurrentStageId { get; }
public string? CurrentEntryId { get; }
public ResidentSceneHandle ActiveSceneHandle { get; }
public bool IsTransitionInProgress { get; }
public uint CompletedTransitionCount { get; }
public bool IsPendingReadyToCommit { get; }
```

## Methods

### EnterDirect(string, string, PreparedScene, IViewportRenderer?, bool)

```csharp
public EntryPointDefinition EnterDirect(string stageId, string entryId, PreparedScene preparedScene, IViewportRenderer? renderer = null, bool emitEvent = true)
```

Enters an initial stage (or restores directly to a validated stage/entry) synchronously at a frame boundary.

### RequestTransition(string, string, Func&lt;CancellationToken, ValueTask&lt;PreparedScene>>, ConcurrentTransitionPolicy, CancellationToken)

```csharp
public StageTransitionRequestStatus RequestTransition(string targetStageId, string targetEntryId, Func<CancellationToken, ValueTask<PreparedScene>> prepareScene, ConcurrentTransitionPolicy concurrencyPolicy = ConcurrentTransitionPolicy.Reject, CancellationToken cancellationToken = default)
```

Requests a validated transition to `targetStageId` at `targetEntryId` and starts off-tick preparation. Does not mutate the active stage until [`StageTransitionCoordinator.TryCommitPending`](/reference/smoke-hosting/stagetransitioncoordinator/). Only the exact residency reservation acquired by this operation can be released on failure or cancellation.

### WaitPendingPreparationAsync(CancellationToken)

```csharp
public ValueTask WaitPendingPreparationAsync(CancellationToken cancellationToken = default)
```

Awaits completion of the current pending CPU preparation (if any) without committing it.

### TryCommitPending(IViewportRenderer?, out EntryPointDefinition, ResidencyBudgetOverflowPolicy)

```csharp
public bool TryCommitPending(IViewportRenderer? renderer, out EntryPointDefinition entryPoint, ResidencyBudgetOverflowPolicy overflowPolicy = ResidencyBudgetOverflowPolicy.Reject)
```

Commits a prepared pending transition at the renderer frame boundary. Returns `true` and publishes exactly one [`StageTransitionCompletedEvent`](/reference/smoke-hosting/stagetransitioncompletedevent/) on success. The default budget policy keeps the source on activation failure. EvictSourceFirst may leave no active stage. After retirement, source cleanup errors are reported through LastFailure without undoing the commit.

### CancelPending(IViewportRenderer?)

```csharp
public void CancelPending(IViewportRenderer? renderer = null)
```

Cancels any in-progress transition without affecting the active stage or emitting completion events.

## Related types

[`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/), [`ConcurrentTransitionPolicy`](/reference/smoke-hosting/concurrenttransitionpolicy/), [`EntryPointDefinition`](/reference/smoke-hosting/entrypointdefinition/), [`GameEventBus`](/reference/smoke-hosting/gameeventbus/), [`PreparedScene`](/reference/smoke-hosting/preparedscene/), [`ResidencyBudgetOverflowPolicy`](/reference/smoke-hosting/residencybudgetoverflowpolicy/), [`ResidentSceneHandle`](/reference/smoke-hosting/residentscenehandle/), [`SceneResidencyController`](/reference/smoke-hosting/sceneresidencycontroller/), [`StageCatalog`](/reference/smoke-hosting/stagecatalog/), [`StageTransitionRequestStatus`](/reference/smoke-hosting/stagetransitionrequeststatus/)
