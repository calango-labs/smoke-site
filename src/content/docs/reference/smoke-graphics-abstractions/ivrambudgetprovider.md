---
title: "IVramBudgetProvider"
description: "Backend-agnostic provider of live device-local VRAM budget snapshots for headless-testable mip streaming."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/TextureMipStreaming.cs)

Backend-agnostic provider of live device-local VRAM budget snapshots for headless-testable mip streaming.

```csharp
public interface IVramBudgetProvider
```

## Methods

```csharp
VramBudgetSnapshot QueryVramBudget()
```

## Related types

[`VramBudgetSnapshot`](/reference/smoke-graphics-abstractions/vrambudgetsnapshot/)
