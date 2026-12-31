---
title: "AsyncPipelineState"
description: "Compilation lifecycle state of an AsyncPipelineSlot."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/AsyncPipelineCompilation.cs)

Compilation lifecycle state of an [`AsyncPipelineSlot`](/reference/smoke-graphics-abstractions/asyncpipelineslot/).

```csharp
public enum AsyncPipelineState : byte
```

## Values

- `Unassigned = 0`
- `Compiling = 1`
- `Ready = 2`
- `Failed = 3`
