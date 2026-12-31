---
title: "AutomaticLightPresentation"
description: "Switches the visible lamp meshes and fills the available local light slots with the nearest active fixtures."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/AutomaticLightPresentation.cs)

Switches the visible lamp meshes and fills the available local light slots with the nearest active fixtures.

```csharp
public sealed class AutomaticLightPresentation
```

## Constructors

```csharp
public AutomaticLightPresentation()
```

## Methods

### Add(LocalLight, MeshBatchHandle, MeshBatchHandle, int, ViewportMeshInstance)

```csharp
public void Add(LocalLight light, MeshBatchHandle unlit, MeshBatchHandle lit, int index, ViewportMeshInstance pose)
```

Registers the initially unlit lamp. The lit mesh starts hidden.

Signatures without a description:

```csharp
public int AppendActive<T>(ISceneRenderQueue renderer, Vector3 observer, Span<LocalLight> available, in T conditions, AutomaticLightPresentation.Activation<T> activation)
```

## Related types

[`ISceneRenderQueue`](/reference/smoke-graphics-abstractions/iscenerenderqueue/), [`LocalLight`](/reference/smoke-graphics-abstractions/locallight/), [`MeshBatchHandle`](/reference/smoke-graphics-abstractions/meshbatchhandle/), [`ViewportMeshInstance`](/reference/smoke-graphics-abstractions/viewportmeshinstance/)
