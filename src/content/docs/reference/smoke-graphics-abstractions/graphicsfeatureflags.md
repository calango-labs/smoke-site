---
title: "GraphicsFeatureFlags"
description: "Optional GPU features probed at device selection time."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/GraphicsHardwareCapabilities.cs)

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
