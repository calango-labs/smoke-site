---
title: "ImportedSkin"
description: "A glTF skin."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/ImportedScene.cs)

A glTF skin. Joints are scene node indices in palette order.

```csharp
public sealed class ImportedSkin
```

## Properties

```csharp
public string Name { get; }
public ReadOnlyMemory<int> Joints { get; }
public ReadOnlyMemory<Matrix4x4> InverseBindMatrices { get; }
public int? SkeletonRoot { get; }
```
