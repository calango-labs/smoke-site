---
title: "Scene"
description: "An append-only hierarchy with scene-local entity indices and editable local transforms."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Core`](/reference/smoke-core/), assembly `Smoke.Core`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Core/Scene.cs)

An append-only hierarchy with scene-local entity indices and editable local transforms.

```csharp
public sealed class Scene
```

## Constructors

```csharp
public Scene()
```

## Properties

```csharp
public int Count { get; }
public SceneEntity this[int entityIndex] { get; }
```

## Methods

### CopyWorldTransforms(Span&lt;Matrix4x4>)

```csharp
public void CopyWorldTransforms(Span<Matrix4x4> destination)
```

Writes one world transform per entity, in entity index order.

Signatures without a description:

```csharp
public int AddEntity(string name, Matrix4x4 localTransform, int? parentIndex = null)
public void SetLocalTransform(int entityIndex, Matrix4x4 localTransform)
```

## Related types

[`SceneEntity`](/reference/smoke-core/sceneentity/)
