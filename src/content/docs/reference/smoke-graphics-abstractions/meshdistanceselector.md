---
title: "MeshDistanceSelector"
description: "Switches several poses together around one anchor, independently of per-model LOD."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MeshDistanceSelector.cs)

Switches several poses together around one anchor, independently of per-model LOD.

```csharp
public sealed class MeshDistanceSelector
```

## Constructors

```csharp
public MeshDistanceSelector(Vector3 origin, float switchMeters, bool isProxy)
```

## Properties

```csharp
public bool IsProxy { get; }
```

## Methods

```csharp
public bool Contains(Vector3 eye)
```
