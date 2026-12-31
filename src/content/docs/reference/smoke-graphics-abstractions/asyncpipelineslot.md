---
title: "AsyncPipelineSlot"
description: "Identifies a scene or skinned graphics pipeline slot eligible for asynchronous background compilation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/AsyncPipelineCompilation.cs)

Identifies a scene or skinned graphics pipeline slot eligible for asynchronous background compilation.

```csharp
public enum AsyncPipelineSlot
```

## Values

- `SceneOpaque = 0`
- `SceneInstancedOpaque = 1`
- `SceneBlend = 2`
- `SceneInstancedBlend = 3`
- `SceneDepthEqual = 4`
- `SceneInstancedDepthEqual = 5`
- `SceneDepthOnly = 6`
- `SceneInstancedDepthOnly = 7`
- `SceneDepthMask = 8`
- `SceneInstancedDepthMask = 9`
- `SkinnedOpaque = 10`
- `SkinnedDepthEqual = 11`
- `SkinnedDepthOnly = 12`
- `SkinnedDepthMask = 13`
- `SkinnedBlend = 14`
- `SceneSimpleOpaque = 15`
- `SceneInstancedSimpleOpaque = 16`
- `SceneSimpleDepthEqual = 17`
- `SceneInstancedSimpleDepthEqual = 18`
