---
title: "DrawIndexedIndirectCommand"
description: "Matches Vulkan's native VkDrawIndexedIndirectCommand 20-byte struct layout for GPU-driven rendering."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/GpuIndirectContracts.cs)

Matches Vulkan's native `VkDrawIndexedIndirectCommand` 20-byte struct layout for GPU-driven rendering.

```csharp
public struct DrawIndexedIndirectCommand
```

## Fields

```csharp
public uint IndexCount
public uint InstanceCount
public uint FirstIndex
public int VertexOffset
public uint FirstInstance
```
