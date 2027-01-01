---
title: "EntityPool"
description: "A fixed set of copies of one prototype entity, spawned and despawned at runtime without allocating."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Hosting/EntityPool.cs)

A fixed set of copies of one prototype entity, spawned and despawned at runtime without allocating. Create it during Load, after attaching every prototype part. Copies share the prototype's mesh batches.

```csharp
public sealed class EntityPool
```

Handles are only meaningful for the pool that issued them. Use from the scene's owning thread.

## Constructors

### EntityPool(GameScene, Entity, int)

```csharp
public EntityPool(GameScene scene, Entity prototype, int capacity)
```

Adds `capacity` hidden copies of `prototype` to `scene`. The prototype's orientation and scale are captured now; parts attached to it later are not copied.

- Throws `ArgumentException`: The prototype belongs to another scene or is skinned.
- Throws `InvalidOperationException`: The scene is already sealed.

## Properties

```csharp
public int Capacity { get; }
public int ActiveCount { get; }
```

## Methods

### TrySpawn(Vector3, out SlotHandle)

```csharp
public bool TrySpawn(Vector3 position, out SlotHandle handle)
```

Shows a free copy at `position` with the captured orientation and scale. A spawned copy is always visible, even when the prototype is hidden. Returns false when the pool is full.

- Throws `ArgumentOutOfRangeException`: The position is not finite; no copy is consumed.

### TryGet(SlotHandle, out Entity)

```csharp
public bool TryGet(SlotHandle handle, out Entity entity)
```

Gets the copy behind a live handle. The returned [`Entity`](/reference/smoke-hosting/entity/) outlives the handle and may later belong to another spawn, so keep the handle and look the entity up when needed.

### Despawn(SlotHandle)

```csharp
public bool Despawn(SlotHandle handle)
```

Hides and releases the copy. Returns false for a stale or invalid handle.

### Clear()

```csharp
public void Clear()
```

Hides and releases every copy. Previously issued handles stay stale.

## Related types

[`SlotHandle`](/reference/smoke-core/slothandle/), [`Entity`](/reference/smoke-hosting/entity/), [`GameScene`](/reference/smoke-hosting/gamescene/)
