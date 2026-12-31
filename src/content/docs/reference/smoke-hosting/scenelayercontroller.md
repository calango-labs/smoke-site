---
title: "SceneLayerController"
description: "Optional visual layer controller for a GameScene."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/SceneLayerController.cs)

Optional visual layer controller for a [`GameScene`](/reference/smoke-hosting/gamescene/). Groups resident root [`Entity`](/reference/smoke-hosting/entity/) handles into layers whose visibility can be toggled or switched without duplicating meshes, batches, or scenes, and without adding state to [`GameScene`](/reference/smoke-hosting/gamescene/) or [`Entity`](/reference/smoke-hosting/entity/) for games that do not opt in.

```csharp
public sealed class SceneLayerController
```

Residency vs. visibility: Hiding a layer toggles [`Entity.Visible`](/reference/smoke-hosting/entity/) on its managed roots so attached parts follow automatically. All entities remain resident in RAM and their mesh batches remain resident in VRAM; hiding a layer does not unload resources or suspend gameplay simulation.

Ownership and visibility contract: Create the controller during scene loading, define layers, assign each managed root to at most one layer, and call [`SceneLayerController.Freeze`](/reference/smoke-hosting/scenelayercontroller/) before [`GameScene.Initialize`](/reference/smoke-hosting/gamescene/) so initial effective visibility is applied prior to the first graphics submission. Entities not assigned to any layer remain independent.

After [`SceneLayerController.Freeze`](/reference/smoke-hosting/scenelayercontroller/), the controller exclusively owns [`Entity.Visible`](/reference/smoke-hosting/entity/) for managed roots. Use [`SceneLayerController.SetLocalVisible`](/reference/smoke-hosting/scenelayercontroller/) to change an entity's local visibility (including while its layer is hidden); direct writes to [`Entity.Visible`](/reference/smoke-hosting/entity/) on managed roots are not intercepted. Effective visibility is `localVisible && layerActive`. Do not manage the same root entity with multiple controllers simultaneously.

Threading and lifetime: Use exclusively on the scene's owning thread outside concurrent [`GameScene.Draw`](/reference/smoke-hosting/gamescene/) calls. The controller holds no static references, event subscriptions, or unmanaged resources; dropping references to the scene and controller releases them normally.

## Constructors

### SceneLayerController(GameScene, int, int)

```csharp
public SceneLayerController(GameScene scene, int layerCapacity, int memberCapacity)
```

Creates a visual layer controller for `scene` with explicit upfront capacities.

- `scene`: The scene whose root entities this controller will manage.
- `layerCapacity`: Maximum number of layers that can be created.
- `memberCapacity`: Maximum total number of root entities that can be assigned across all layers.

### SceneLayerController(GameScene, int)

```csharp
public SceneLayerController(GameScene scene, int layerCapacity)
```

Creates a visual layer controller for `scene` with member capacity derived from the scene's current [`GameScene.EntityCount`](/reference/smoke-hosting/gamescene/).

## Properties

### Scene

```csharp
public GameScene Scene { get; }
```

Gets the scene managed by this controller.

### LayerCount

```csharp
public int LayerCount { get; }
```

Gets the number of layers created so far.

### LayerCapacity

```csharp
public int LayerCapacity { get; }
```

Gets the configured maximum number of layers.

### MemberCount

```csharp
public int MemberCount { get; }
```

Gets the number of root entities assigned to layers.

### MemberCapacity

```csharp
public int MemberCapacity { get; }
```

Gets the configured maximum number of assigned root entities.

### IsFrozen

```csharp
public bool IsFrozen { get; }
```

Gets whether topology configuration has been frozen via [`SceneLayerController.Freeze`](/reference/smoke-hosting/scenelayercontroller/).

## Methods

### CreateLayer(bool)

```csharp
public SceneLayer CreateLayer(bool initiallyActive = true)
```

Defines a new visual layer during configuration.

- `initiallyActive`: Whether the layer starts active when [`SceneLayerController.Freeze`](/reference/smoke-hosting/scenelayercontroller/) is called.

### Assign(SceneLayer, Entity)

```csharp
public void Assign(SceneLayer layer, Entity entity)
```

Assigns a root `entity` to `layer` during configuration. Each root entity may belong to at most one layer in this controller; attached parts follow the root.

### Freeze()

```csharp
public void Freeze()
```

Freezes layer topology, compacts member storage for allocation-free switching, and applies initial effective visibility to all managed root entities. Call before [`GameScene.Initialize`](/reference/smoke-hosting/gamescene/) so inactive layers are hidden on the first frame. Calling [`SceneLayerController.Freeze`](/reference/smoke-hosting/scenelayercontroller/) when already frozen is a no-op.

### IsActive(SceneLayer)

```csharp
public bool IsActive(SceneLayer layer)
```

Gets whether `layer` is currently active.

### GetEntityCount(SceneLayer)

```csharp
public int GetEntityCount(SceneLayer layer)
```

Gets the number of root entities assigned to `layer`.

### IsManaged(Entity)

```csharp
public bool IsManaged(Entity entity)
```

Gets whether `entity` is assigned to any layer in this controller.

### TryGetLayer(Entity, out SceneLayer)

```csharp
public bool TryGetLayer(Entity entity, out SceneLayer layer)
```

Attempts to retrieve the layer to which `entity` is assigned.

### IsLocalVisible(Entity)

```csharp
public bool IsLocalVisible(Entity entity)
```

Gets the local visibility of a managed `entity`, independent of whether its layer is active.

### SetLocalVisible(Entity, bool)

```csharp
public void SetLocalVisible(Entity entity, bool visible)
```

Sets the local visibility of a managed `entity`. When the entity's layer is active after [`SceneLayerController.Freeze`](/reference/smoke-hosting/scenelayercontroller/), updates [`Entity.Visible`](/reference/smoke-hosting/entity/) immediately. When the layer is hidden, records the desired local state so it takes effect when the layer is shown.

### SetActive(SceneLayer, bool)

```csharp
public void SetActive(SceneLayer layer, bool active)
```

Sets whether `layer` is active. Idempotent when the layer is already in the requested state. Visits only root entities assigned to `layer`.

### Show(SceneLayer)

```csharp
public void Show(SceneLayer layer)
```

Activates `layer` without changing other layers.

### Hide(SceneLayer)

```csharp
public void Hide(SceneLayer layer)
```

Deactivates `layer` without changing other layers.

### Switch(SceneLayer, SceneLayer)

```csharp
public void Switch(SceneLayer from, SceneLayer to)
```

Deactivates `from` and activates `to` in one validated operation. Validates both handles before modifying state. Switching a layer to itself ensures it is active (and is a no-op if already active). Visits only entities belonging to the involved layers.

## Related types

[`Entity`](/reference/smoke-hosting/entity/), [`GameScene`](/reference/smoke-hosting/gamescene/), [`SceneLayer`](/reference/smoke-hosting/scenelayer/)
