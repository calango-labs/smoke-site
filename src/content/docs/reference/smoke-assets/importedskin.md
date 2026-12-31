---
title: "ImportedSkin"
description: "A glTF skin."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](/source/src/Smoke.Assets/ImportedScene.cs)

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
