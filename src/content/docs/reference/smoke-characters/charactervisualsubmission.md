---
title: "CharacterVisualSubmission"
description: "Public class in Smoke.Characters."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/CharacterVisualSubmission.cs)

```csharp
public static class CharacterVisualSubmission
```

## Methods

```csharp
public static void Submit(IViewportRenderer renderer, ref CharacterVisualBatch<SkinnedBatchHandle> batch, in ViewportMeshInstance pose, ReadOnlySpan<Matrix4x4> joints, bool visible)
public static void Submit(IViewportRenderer renderer, ref CharacterVisualBatch<MeshBatchHandle> batch, in ViewportMeshInstance pose, bool visible)
```

## Related types

[`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/), [`MeshBatchHandle`](/reference/smoke-graphics-abstractions/meshbatchhandle/), [`SkinnedBatchHandle`](/reference/smoke-graphics-abstractions/skinnedbatchhandle/), [`ViewportMeshInstance`](/reference/smoke-graphics-abstractions/viewportmeshinstance/)
