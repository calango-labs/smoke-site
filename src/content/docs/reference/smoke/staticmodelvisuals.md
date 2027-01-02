---
title: "StaticModelVisuals"
description: "Connects cooked models to GameScene."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke`](/reference/smoke/), assembly `Smoke`, [source](/source/src/Smoke/StaticModelVisuals.cs)

Connects cooked models to [`GameScene`](/reference/smoke-hosting/gamescene/).

```csharp
public static class StaticModelVisuals
```

## Methods

### ToVisual(StaticModelAsset)

```csharp
public static MeshVisual ToVisual(this StaticModelAsset model)
```

Creates a visual with the textures of the model and its levels of detail. The mid-distance level is drawn below 25% of the view height and the far one below 8%. Keep the result and add it repeatedly to draw the entities as instances.

Use a `with` expression to choose other [`MeshVisual.Lods`](/reference/smoke-hosting/meshvisual/) or a [`MeshVisual.MaxDrawDistance`](/reference/smoke-hosting/meshvisual/).

## Related types

[`StaticModelAsset`](/reference/smoke-assets/staticmodelasset/), [`MeshVisual`](/reference/smoke-hosting/meshvisual/)
