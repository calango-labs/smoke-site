---
title: "SceneResidencyController"
description: "Opt-in multi-scene residency controller that manages independent GameScene instances (persistent and additive areas) with generational handles, off-tick CPU preparation, atomic frame-boundary commit/replace, batch-budget enforcement, renderer ownership enforcement, and safe deferred GPU resource ret"
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/SceneResidencyController.cs)

Opt-in multi-scene residency controller that manages independent [`GameScene`](/reference/smoke-hosting/gamescene/) instances (persistent and additive areas) with generational handles, off-tick CPU preparation, atomic frame-boundary commit/replace, batch-budget enforcement, renderer ownership enforcement, and safe deferred GPU resource retirement.

```csharp
public sealed class SceneResidencyController
```

## Constructors

```csharp
public SceneResidencyController(int maxResidentScenes = 16, int maxTotalBatches = 2147483647)
```

## Properties

```csharp
public int MaxResidentScenes { get; }
public int MaxTotalBatches { get; }
public int ActiveCount { get; }
public int OccupiedCount { get; }
public int TotalRegisteredBatches { get; }
```

## Methods

### Prepare(string, PreparedScene, bool)

```csharp
public ResidentSceneHandle Prepare(string sceneId, PreparedScene prepared, bool isPersistent = false)
```

Registers a synchronously built scene in [`ResidentSceneState.Prepared`](/reference/smoke-hosting/residentscenestate/) state without touching the renderer.

### PrepareAsync(string, Func&lt;CancellationToken, ValueTask&lt;PreparedScene>>, bool, CancellationToken)

```csharp
public ValueTask<ResidentSceneHandle> PrepareAsync(string sceneId, Func<CancellationToken, ValueTask<PreparedScene>> prepareData, bool isPersistent = false, CancellationToken cancellationToken = default)
```

Runs consumer CPU scene preparation asynchronously off-tick, transitioning the slot from [`ResidentSceneState.Preparing`](/reference/smoke-hosting/residentscenestate/) to [`ResidentSceneState.Prepared`](/reference/smoke-hosting/residentscenestate/). Cancelled or late completions never publish state into reused or unloaded slots.

### Commit(ResidentSceneHandle, IViewportRenderer)

```csharp
public void Commit(ResidentSceneHandle handle, IViewportRenderer renderer)
```

Commits a [`ResidentSceneState.Prepared`](/reference/smoke-hosting/residentscenestate/) scene to `renderer` on the renderer thread. Uses additive registration so active camera and other scenes remain untouched.

### Replace(ResidentSceneHandle, ResidentSceneHandle, IViewportRenderer, ResidencyBudgetOverflowPolicy)

```csharp
public void Replace(ResidentSceneHandle source, ResidentSceneHandle preparedTarget, IViewportRenderer renderer, ResidencyBudgetOverflowPolicy overflowPolicy = ResidencyBudgetOverflowPolicy.Reject)
```

Atomically replaces an active non-persistent `source` scene with a prepared `preparedTarget` scene on the renderer thread. Under [`ResidencyBudgetOverflowPolicy.Reject`](/reference/smoke-hosting/residencybudgetoverflowpolicy/), commits target before unloading source so no blank frame occurs and source remains intact if target fails. Rejects before any mutation if `source` is attached to a different renderer.

### Unload(ResidentSceneHandle, IViewportRenderer?)

```csharp
public bool Unload(ResidentSceneHandle handle, IViewportRenderer? renderer = null)
```

Unloads a scene (whether Preparing, Prepared, Active, or Faulted), retiring its GPU batches via normal deferred retirement on its owning renderer and clearing all managed references so GC can reclaim exclusive data. When `renderer` is `null`, releases using the renderer the scene was committed to. Throws `InvalidOperationException` without mutating state if a non-null `renderer` does not match the scene's owning renderer. Returns `false` if the handle is already stale/unloaded.

### UnloadNonPersistent(IViewportRenderer?)

```csharp
public int UnloadNonPersistent(IViewportRenderer? renderer = null)
```

Unloads all non-persistent scenes, preserving persistent scenes intact. Rejects before any mutation if a non-null `renderer` does not match an attached non-persistent scene's owner. If an `onUnload` callback throws, remaining non-persistent scenes are still unloaded before rethrowing.

### ReattachToRenderer(IViewportRenderer)

```csharp
public void ReattachToRenderer(IViewportRenderer newRenderer)
```

Re-attaches all currently [`ResidentSceneState.Active`](/reference/smoke-hosting/residentscenestate/) scenes to a newly recreated renderer and updates their owning renderer reference.

### DrawActive(IViewportRenderer)

```csharp
public void DrawActive(IViewportRenderer renderer)
```

Draws dirty updates for all [`ResidentSceneState.Active`](/reference/smoke-hosting/residentscenestate/) scenes without allocations and without holding internal locks during renderer calls.

### Shutdown(IViewportRenderer?)

```csharp
public void Shutdown(IViewportRenderer? renderer = null)
```

Unloads all resident and preparing scenes cleanly. Safe to call repeatedly. Rejects before marking disposed if a non-null `renderer` does not match an attached scene's owner. If an `onUnload` callback throws, all remaining scenes are still unloaded before rethrowing.

Signatures without a description:

```csharp
public bool IsHandleValid(ResidentSceneHandle handle)
public ResidentSceneState GetState(ResidentSceneHandle handle)
public bool TryGetScene(ResidentSceneHandle handle, out GameScene? scene)
public bool TryGetLayers(ResidentSceneHandle handle, out SceneLayerController? layers)
public bool TryGetError(ResidentSceneHandle handle, out Exception? error)
public bool TryFindById(string sceneId, out ResidentSceneHandle handle)
```

## Related types

[`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/), [`GameScene`](/reference/smoke-hosting/gamescene/), [`PreparedScene`](/reference/smoke-hosting/preparedscene/), [`ResidencyBudgetOverflowPolicy`](/reference/smoke-hosting/residencybudgetoverflowpolicy/), [`ResidentSceneHandle`](/reference/smoke-hosting/residentscenehandle/), [`ResidentSceneState`](/reference/smoke-hosting/residentscenestate/), [`SceneLayerController`](/reference/smoke-hosting/scenelayercontroller/)
