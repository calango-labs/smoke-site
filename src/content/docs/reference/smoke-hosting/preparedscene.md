---
title: "PreparedScene"
description: "Consumer-built CPU scene payload ready to be committed to a renderer."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Hosting/SceneResidencyController.cs)

Consumer-built CPU scene payload ready to be committed to a renderer.

```csharp
public sealed class PreparedScene
```

## Constructors

```csharp
public PreparedScene(GameScene scene, SceneLayerController? layers = null, Action? onUnload = null)
```

## Properties

```csharp
public GameScene Scene { get; }
public SceneLayerController? Layers { get; }
```

## Related types

[`GameScene`](/reference/smoke-hosting/gamescene/), [`SceneLayerController`](/reference/smoke-hosting/scenelayercontroller/)
