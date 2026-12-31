---
title: "GameScene"
description: "Translation-only scene that batches entities by shared mesh for instanced rendering."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/GameScene.cs)

Translation-only scene that batches entities by shared mesh for instanced rendering. Populate during Load.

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

Adds a visible entity. Call it only while loading, and create in advance any objects that appear later.

- `visual`: The geometry and scale. Entities that share an untextured mesh are drawn as instances.
- `position`: The world-space position.
- `color`: A tint with components from 0 to 1. White when omitted.
- Returns: A handle for moving and hiding the entity.
- Throws `InvalidOperationException`: The scene is sealed.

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

Ends loading. Entities can then move and change visibility, but not be added. [`GameScene.Initialize`](/reference/smoke-hosting/gamescene/) also seals. Repeated calls do nothing.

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

## Related types

[`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/), [`Entity`](/reference/smoke-hosting/entity/), [`EntityPart`](/reference/smoke-hosting/entitypart/), [`MeshVisual`](/reference/smoke-hosting/meshvisual/)
