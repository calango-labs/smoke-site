---
title: "RenderGraphImageUsage"
description: "Semantic GPU usage state of a render-graph image resource."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/RenderGraph.cs)

Semantic GPU usage state of a render-graph image resource.

```csharp
public enum RenderGraphImageUsage : byte
```

## Values

- `Undefined = 0`
- `ColorAttachmentWrite = 1`
- `DepthStencilWrite = 2`
- `DepthStencilReadOnly = 3`
- `FragmentShaderRead = 4`
- `ComputeShaderRead = 5`
- `ComputeShaderWrite = 6`
- `TransferSrc = 7`
- `TransferDst = 8`
- `PresentSrc = 9`
- `ShaderRead = 10`
