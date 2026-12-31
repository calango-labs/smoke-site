---
title: "SceneLayer"
description: "A typed handle identifying one visual layer owned by a SceneLayerController."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/SceneLayerController.cs)

A typed handle identifying one visual layer owned by a [`SceneLayerController`](/reference/smoke-hosting/scenelayercontroller/).

```csharp
public readonly struct SceneLayer : IEquatable<SceneLayer>
```

## Properties

### IsValid

```csharp
public bool IsValid { get; }
```

Gets whether this handle refers to a layer created by a controller.

## Operators

```csharp
public static bool operator ==(SceneLayer left, SceneLayer right)
public static bool operator !=(SceneLayer left, SceneLayer right)
```
