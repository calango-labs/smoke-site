---
title: "GraphicsFeatureFlags"
description: "Optional GPU features probed at device selection time."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/GraphicsHardwareCapabilities.cs)

Optional GPU features probed at device selection time.

```csharp
[Flags]
public enum GraphicsFeatureFlags : uint
```

## Values

- `None = 0`
- `SamplerAnisotropy = 1`
- `BcTextureCompression = 2`
- `BindlessDescriptors = 4`
- `MultiDrawIndirect = 8`
- `DrawIndirectCount = 16`
- `HostImageCopy = 32`
- `DedicatedTransferQueue = 64`
- `DedicatedComputeQueue = 128`
- `PipelineCacheControl = 256`
- `MemoryBudgetQuery = 512`
- `ShaderDemoteToHelperInvocation = 1024`
- `ShaderDrawParameters = 2048`
