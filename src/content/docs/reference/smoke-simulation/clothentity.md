---
title: "ClothEntity"
description: "Draws a ClothSimulation in a GameScene, with shadows and motion blur."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Simulation`](/reference/smoke-simulation/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Simulation/ClothEntity.cs)

Draws a [`ClothSimulation`](/reference/smoke-physics/clothsimulation/) in a [`GameScene`](/reference/smoke-hosting/gamescene/), with shadows and motion blur. Create it during Load.

```csharp
public sealed class ClothEntity
```

In each fixed step, call [`ClothSimulation.Step`](/reference/smoke-physics/clothsimulation/) and then [`ClothEntity.Commit`](/reference/smoke-simulation/clothentity/). Use it from the scene's owning thread. Updates do not allocate. Commit places [`ClothEntity.Entity`](/reference/smoke-simulation/clothentity/), so the game controls only its visibility.

## Constructors

### ClothEntity(GameScene, ClothSimulation, in MeshMaterial, int, ReadOnlyMemory&lt;RgbaTextureImage>, ReadOnlyMemory&lt;MeshTexture>)

```csharp
public ClothEntity(GameScene scene, ClothSimulation simulation, in MeshMaterial material, int subdivisions = 2, ReadOnlyMemory<RgbaTextureImage> images = default, ReadOnlyMemory<MeshTexture> textures = default)
```

Adds the cloth to a scene that is still loading.

- `scene`: The scene that draws it.
- `simulation`: The cloth, with at most [`SkinnedMeshData.MaximumJoints`](/reference/smoke-graphics-abstractions/skinnedmeshdata/) particles.
- `material`: The surface. Both sides are always drawn. Texture coordinates go from 0 to 1 along the columns and the rows.
- `subdivisions`: The drawn cells along each side of a simulated cell. More of them make the folds rounder.
- `images`: The images referenced by `textures`.
- `textures`: The textures referenced by the material.
- Throws `InvalidOperationException`: The scene is sealed.

## Properties

### Entity

```csharp
public Entity Entity { get; }
```

The entity that draws the cloth.

Signatures without a description:

```csharp
public ClothSimulation Simulation { get; }
```

## Methods

### Commit()

```csharp
public void Commit()
```

Draws the current shape of the simulation from the next frame on.

## Related types

[`MeshMaterial`](/reference/smoke-graphics-abstractions/meshmaterial/), [`MeshTexture`](/reference/smoke-graphics-abstractions/meshtexture/), [`RgbaTextureImage`](/reference/smoke-graphics-abstractions/rgbatextureimage/), [`Entity`](/reference/smoke-hosting/entity/), [`GameScene`](/reference/smoke-hosting/gamescene/), [`ClothSimulation`](/reference/smoke-physics/clothsimulation/)
