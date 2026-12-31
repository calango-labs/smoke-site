---
title: "SceneDocument"
description: "Versioned authoring data shared by the editor, cooker and distributed runtime."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/SceneDocument.cs)

Versioned authoring data shared by the editor, cooker and distributed runtime.

```csharp
public sealed record SceneDocument : IEquatable<SceneDocument>
```

## Constructors

### SceneDocument(int, ScenePlacement\[\])

```csharp
public SceneDocument(int Version, ScenePlacement[] Entities)
```

Versioned authoring data shared by the editor, cooker and distributed runtime.

## Fields

```csharp
public const string Extension = ".smscene"
public const int CurrentVersion = 1
```

## Properties

```csharp
public int Version { get; init; }
public ScenePlacement[] Entities { get; init; }
public SceneMapMetadata? MapMetadata { get; init; }
```

## Methods

### GetWorldTransforms()

```csharp
public Matrix4x4[] GetWorldTransforms()
```

Projects the authored hierarchy into world transforms in entity order.

Signatures without a description:

```csharp
public static SceneDocument Load(string path)
public Task SaveAsync(string path, CancellationToken cancellationToken = default)
public SceneProjection Project(Func<string, StaticModelAsset>? loadModel = null)
```

## Operators

```csharp
public static bool operator !=(SceneDocument? left, SceneDocument? right)
public static bool operator ==(SceneDocument? left, SceneDocument? right)
```

## Related types

[`SceneMapMetadata`](/reference/smoke-assets/scenemapmetadata/), [`ScenePlacement`](/reference/smoke-assets/sceneplacement/), [`SceneProjection`](/reference/smoke-assets/sceneprojection/), [`StaticModelAsset`](/reference/smoke-assets/staticmodelasset/)
