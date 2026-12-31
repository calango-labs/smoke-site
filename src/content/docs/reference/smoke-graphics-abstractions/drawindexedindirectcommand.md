---
title: "DrawIndexedIndirectCommand"
description: "Matches Vulkan's native VkDrawIndexedIndirectCommand 20-byte struct layout for GPU-driven rendering."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/GpuIndirectContracts.cs)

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
