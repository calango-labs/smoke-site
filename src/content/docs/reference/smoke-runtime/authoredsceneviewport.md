---
title: "AuthoredSceneViewport"
description: "Owns the resident Vulkan batches for one authored scene."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Runtime`](/reference/smoke-runtime/), assembly `Smoke.Runtime`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Runtime/AuthoredSceneViewport.cs)

Owns the resident Vulkan batches for one authored scene. Call on the renderer thread.

```csharp
public sealed class AuthoredSceneViewport : IDisposable
```

## Constructors

```csharp
public AuthoredSceneViewport(IViewportRenderer renderer, SceneBatchProjection scene)
```

## Properties

```csharp
public SceneBatchProjection Projection { get; }
```

## Methods

```csharp
public void Update(SceneBatchProjection scene)
public void Dispose()
```

## Related types

[`SceneBatchProjection`](/reference/smoke-assets/scenebatchprojection/), [`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/)
