---
title: "MeshSkinWeights"
description: "Up to four joint influences for one skinned vertex."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/SkinnedMeshData.cs)

Up to four joint influences for one skinned vertex.

```csharp
public readonly struct MeshSkinWeights
```

Joint indices select entries in the mesh's joint palette. Weights are non-negative and sum to one. A joint with a zero weight must still be a valid palette index; importers write zero for unused influences.

## Constructors

```csharp
public MeshSkinWeights(ushort joint0, ushort joint1, ushort joint2, ushort joint3, float weight0, float weight1, float weight2, float weight3)
```

## Fields

```csharp
public readonly ushort Joint0
public readonly ushort Joint1
public readonly ushort Joint2
public readonly ushort Joint3
public readonly float Weight0
public readonly float Weight1
public readonly float Weight2
public readonly float Weight3
```
