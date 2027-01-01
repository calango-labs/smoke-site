---
title: "GameScene"
description: "Scene that batches entities by shared mesh for instanced rendering."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Hosting/GameScene.Interpolation.cs)

Scene that batches entities by shared mesh for instanced rendering. Populate during Load.

```csharp
public sealed class GameScene
```

## Constructors

```csharp
public GameScene()
```

## Properties

### EntityCount

```csharp
public int EntityCount { get; }
```

The number of entities added, including hidden ones. Attached parts do not count.

### IsSealed

```csharp
public bool IsSealed { get; }
```

Whether loading has ended. A sealed scene rejects [`GameScene.Add`](/reference/smoke-hosting/gamescene/) and [`GameScene.Attach`](/reference/smoke-hosting/gamescene/).

### IsAttachedToRenderer

```csharp
public bool IsAttachedToRenderer { get; }
```

Whether the scene is registered with a renderer.

Signatures without a description:

```csharp
public int BatchCount { get; }
```

## Methods

### Contains(Entity)

```csharp
public bool Contains(Entity entity)
```

Whether `entity` belongs to this scene.

### CopyEntities(Span&lt;Entity>)

```csharp
public void CopyEntities(Span<Entity> destination)
```

Copies all entity handles in append-only creation order into `destination`.

### GetPartCount(Entity)

```csharp
public int GetPartCount(Entity entity)
```

Returns the number of visual parts (primary visual plus attachments) owned by `entity`.

### CopyParts(Entity, Span&lt;EntityPart>)

```csharp
public int CopyParts(Entity entity, Span<EntityPart> destination)
```

Copies visual parts for `entity` with the primary visual at index 0 followed by attachments in insertion order.

### Add(MeshVisual, Vector3, Vector3?)

```csharp
public Entity Add(MeshVisual visual, Vector3 position = default, Vector3? color = null)
```

Adds a visible entity. Call it only while loading, and create in advance any objects that appear later, for example with [`EntityPool`](/reference/smoke-hosting/entitypool/).

- `visual`: The geometry and scale. Entities that share a mesh and textures are drawn as instances.
- `position`: The world-space position.
- `color`: A tint with components from 0 to 1. White when omitted.
- Returns: A handle for moving and hiding the entity.
- Throws `InvalidOperationException`: The scene is sealed.

### AddSkinned(in SkinnedVisual, Vector3, Vector3?)

```csharp
public Entity AddSkinned(in SkinnedVisual visual, Vector3 position = default, Vector3? color = null)
```

Adds a visible entity drawn with GPU skinning, in its bind pose until something animates it. Call it only while loading. Entities added with the same mesh and textures share one batch, culled with the bounds of all of them, and each keep their own pose.

- `visual`: The mesh, bounds and textures.
- `position`: The world-space position.
- `color`: A tint with components from 0 to 1. White when omitted.
- Returns: A handle for moving, rotating, scaling and hiding the entity.
- Throws `InvalidOperationException`: The scene is sealed.

The renderer can represent the motion of a skinned instance up to about 5.5% of its view depth per frame. A faster one is drawn without motion blur in that frame.

### EditPalette(Entity)

```csharp
public Span<Matrix4x4> EditPalette(Entity entity)
```

The joint palette of a skinned entity, one matrix per joint, submitted on the next draw. Write it before the next [`GameScene.AddSkinned`](/reference/smoke-hosting/gamescene/) call, which may move the storage. Once the scene is sealed the storage no longer moves.

- Throws `ArgumentException`: The entity was not created by [`GameScene.AddSkinned`](/reference/smoke-hosting/gamescene/) in this scene.

### Attach(Entity, MeshVisual, Vector3, Vector3?)

```csharp
public void Attach(Entity root, MeshVisual visual, Vector3 offset = default, Vector3? color = null)
```

Attaches additional geometry that shares the root entity's transform and visibility.

### SetPositions(ReadOnlySpan&lt;Entity>, ReadOnlySpan&lt;Vector3>)

```csharp
public void SetPositions(ReadOnlySpan<Entity> entities, ReadOnlySpan<Vector3> positions)
```

Updates the positions of multiple entities belonging to this scene in a single batch.

### Seal()

```csharp
public void Seal()
```

Ends loading. Entities can then move, rotate, scale and change visibility, but not be added. [`GameScene.Initialize`](/reference/smoke-hosting/gamescene/) also seals. Repeated calls do nothing.

### Initialize(IViewportRenderer)

```csharp
public void Initialize(IViewportRenderer renderer)
```

Seals the scene, uploads its meshes and frames the preview camera on it. Smoke.Game calls this for its own scene. Use the renderer thread.

### InitializeAdditive(IViewportRenderer)

```csharp
public void InitializeAdditive(IViewportRenderer renderer)
```

Registers this scene's batches with `renderer` without calling [`ISceneRenderQueue.SetBatchPreview`](/reference/smoke-graphics-abstractions/iscenerenderqueue/), preserving the active camera, primary mesh, and global renderer state for additive multi-scene composition. If any batch upload fails, all batches registered by this call are rolled back.

### ReleaseRendererResources(IViewportRenderer)

```csharp
public int ReleaseRendererResources(IViewportRenderer renderer)
```

Removes all mesh batches owned by this scene from `renderer` via normal deferred retirement ([`ISceneRenderQueue.RemoveMeshBatch`](/reference/smoke-graphics-abstractions/iscenerenderqueue/)). Safe to call repeatedly. Throws `InvalidOperationException` without mutating state if `renderer` is not the renderer this scene is currently attached to.

### Draw(IViewportRenderer)

```csharp
public void Draw(IViewportRenderer renderer)
```

Sends entities that changed since the last call to the renderer. Smoke.Game calls this for its own scene. Use the renderer thread.

Draws the current state. Use [`GameScene.Draw`](/reference/smoke-hosting/gamescene/) to blend the last fixed step.

### BeginStep()

```csharp
public void BeginStep()
```

Marks the start of a fixed step. Changes made until [`GameScene.EndSteps`](/reference/smoke-hosting/gamescene/) are drawn as motion across the step by [`GameScene.Draw`](/reference/smoke-hosting/gamescene/). Smoke.Game calls this for its own scene. Does nothing before the scene has a renderer.

The first call allocates the history. Later ones do not allocate.

### EndSteps()

```csharp
public void EndSteps()
```

Marks the end of the fixed steps of a frame. Later changes, such as a restart, are drawn at once instead of blended.

### Draw(IViewportRenderer, float)

```csharp
public void Draw(IViewportRenderer renderer, float alpha)
```

Sends changed entities to the renderer, blended between the start and the end of the last fixed step. An entity that appeared, or whose [`Entity.ResetMotion`](/reference/smoke-hosting/entity/) was called, is drawn at its current pose. Use the renderer thread.

- `renderer`: The renderer this scene is attached to.
- `alpha`: Progress from the last step to the next, from 0 to 1. 1 draws the current state.

## Related types

[`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/), [`Entity`](/reference/smoke-hosting/entity/), [`EntityPart`](/reference/smoke-hosting/entitypart/), [`MeshVisual`](/reference/smoke-hosting/meshvisual/), [`SkinnedVisual`](/reference/smoke-hosting/skinnedvisual/)
