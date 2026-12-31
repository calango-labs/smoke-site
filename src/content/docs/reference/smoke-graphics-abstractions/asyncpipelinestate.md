---
title: "AsyncPipelineState"
description: "Compilation lifecycle state of an AsyncPipelineSlot."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/AsyncPipelineCompilation.cs)

Compilation lifecycle state of an [`AsyncPipelineSlot`](/reference/smoke-graphics-abstractions/asyncpipelineslot/).

```csharp
public enum AsyncPipelineState : byte
```

## Values

- `Unassigned = 0`
- `Compiling = 1`
- `Ready = 2`
- `Failed = 3`
