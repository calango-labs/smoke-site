---
title: "SceneBatchProjection"
description: "CPU model bindings and world poses for an authored scene."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/SceneBatchProjection.cs)

CPU model bindings and world poses for an authored scene.

```csharp
public sealed class SceneBatchProjection
```

## Properties

```csharp
public ReadOnlySpan<SceneBatchProjection.ModelBatch> Models { get; }
public ReadOnlySpan<SceneBatchProjection.EntityProjection> Entities { get; }
public ReadOnlySpan<SceneWorldBox> Colliders { get; }
public BoundingBox3 Bounds { get; }
public int InstanceCount { get; }
```

## Methods

### Update(SceneDocument)

```csharp
public SceneBatchProjection Update(SceneDocument document)
```

Reprojects a document edit with the same model bindings, reusing geometry and unchanged poses.

Signatures without a description:

```csharp
public static SceneBatchProjection Create(SceneDocument document, Func<string, StaticModelAsset>? loadModel = null)
public bool SharesModelBindings(SceneBatchProjection other)
```

## Related types

[`SceneBatchProjection.EntityProjection`](/reference/smoke-assets/scenebatchprojection-entityprojection/), [`SceneBatchProjection.ModelBatch`](/reference/smoke-assets/scenebatchprojection-modelbatch/), [`SceneDocument`](/reference/smoke-assets/scenedocument/), [`SceneWorldBox`](/reference/smoke-assets/sceneworldbox/), [`StaticModelAsset`](/reference/smoke-assets/staticmodelasset/), [`BoundingBox3`](/reference/smoke-mathematics/boundingbox3/)
