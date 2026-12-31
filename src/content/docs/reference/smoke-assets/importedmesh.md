---
title: "ImportedMesh"
description: "Geometry in mesh-local space."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/ImportedScene.cs)

Geometry in mesh-local space. Primitive material indices refer to the owning scene.

```csharp
public sealed class ImportedMesh
```

Vertices in primitives without a NORMAL accessor carry a zero normal. A skinned mesh has one set of joint influences per vertex; joint indices refer to the skin of the node that instantiates the mesh.

## Properties

```csharp
public string Name { get; }
public ReadOnlyMemory<MeshVertex> Vertices { get; }
public ReadOnlyMemory<uint> Indices { get; }
public ReadOnlyMemory<MeshPrimitive> Primitives { get; }
public ReadOnlyMemory<MeshSkinWeights> SkinWeights { get; }
public MorphTargetSet? MorphTargets { get; }
public bool IsSkinned { get; }
```

## Related types

[`MeshPrimitive`](/reference/smoke-graphics-abstractions/meshprimitive/), [`MeshSkinWeights`](/reference/smoke-graphics-abstractions/meshskinweights/), [`MeshVertex`](/reference/smoke-graphics-abstractions/meshvertex/), [`MorphTargetSet`](/reference/smoke-graphics-abstractions/morphtargetset/)
