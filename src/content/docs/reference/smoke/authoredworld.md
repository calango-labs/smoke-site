---
title: "AuthoredWorld"
description: "A cooked GLB world held in memory, ready to fill one GameScene."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke`](/reference/smoke/), assembly `Smoke`, [source](/source/src/Smoke/AuthoredWorld.cs)

A cooked GLB world held in memory, ready to fill one [`GameScene`](/reference/smoke-hosting/gamescene/). Not thread-safe.

```csharp
public sealed class AuthoredWorld
```

Load it in `LoadAsync` and populate it before the scene is sealed.

## Methods

### LoadAsync(string, CancellationToken)

```csharp
public static Task<AuthoredWorld> LoadAsync(string indexPath, CancellationToken cancellationToken = default)
```

Reads the world index, every region and every shared asset on a worker thread.

- `indexPath`: Path of the cooked `world.smworld.json`.
- `cancellationToken`: Checked between files.
- Throws `FileNotFoundException`: A cooked file is missing.
- Throws `InvalidDataException`: A cooked file or object is invalid.

### GetObject(string)

```csharp
public CookedRegionEntity GetObject(string semanticId)
```

Returns the object with this semantic ID, from any region.

- Throws `KeyNotFoundException`: No object has the ID.

### TryGetEntity(string, out Entity)

```csharp
public bool TryGetEntity(string semanticId, out Entity entity)
```

Finds the scene entity of an object with a mesh and a semantic ID. False before [`AuthoredWorld.Populate`](/reference/smoke/authoredworld/).

### Populate(GameScene, PhysicsWorld?, Predicate&lt;CookedRegionEntity>?, Func&lt;CookedRegionEntity, float>?)

```csharp
public void Populate(GameScene scene, PhysicsWorld? physics = null, Predicate<CookedRegionEntity>? hasStaticCollider = null, Func<CookedRegionEntity, float>? maxDrawDistance = null)
```

Adds every mesh object to `scene` and its cooked colliders to `physics`.

- `scene`: An unsealed scene.
- `physics`: Receives one static box or triangle mesh per selected collider, with its surface tag. The caller owns and disposes it.
- `hasStaticCollider`: Selects the colliders to add. Null selects all. Unused without physics.
- `maxDrawDistance`: Returns the [`MeshVisual.MaxDrawDistance`](/reference/smoke-hosting/meshvisual/) of an object with a mesh, or zero to draw it at any distance. Null draws every object at any distance.
- Throws `InvalidOperationException`: Already populated, sealed scene or a rejected collider.

Objects whose model was cooked with levels of detail switch between them as [`StaticModelVisuals.ToVisual`](/reference/smoke/staticmodelvisuals/) describes.

Transforms are baked to world space, so children do not follow a parent that moves. An object whose boolean `visible` extra is false is added hidden and keeps its collider.

The callbacks run for every object they apply to before anything is changed. A null argument, a sealed scene, a disposed physics world, an invalid distance or a throwing callback leaves both untouched. Colliders are added first and removed again if one fails. The scene cannot remove entities: its inputs are validated by then, so only a fatal error such as running out of memory can leave it partially filled.

Signatures without a description:

```csharp
public bool TryGetObject(string semanticId, out CookedRegionEntity? obj)
```

## Related types

[`CookedRegionEntity`](/reference/smoke-assets-world/cookedregionentity/), [`Entity`](/reference/smoke-hosting/entity/), [`GameScene`](/reference/smoke-hosting/gamescene/), [`PhysicsWorld`](/reference/smoke-physics/physicsworld/)
