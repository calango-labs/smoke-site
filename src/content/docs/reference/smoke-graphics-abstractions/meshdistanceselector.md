---
title: "MeshDistanceSelector"
description: "Switches several poses together around one anchor, independently of per-model LOD."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/MeshDistanceSelector.cs)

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
