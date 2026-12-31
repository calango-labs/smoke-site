---
title: "RibbonAlignment"
description: "Orientation mode for ribbon cross-sections."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/RibbonTrailSystem.cs)

Orientation mode for ribbon cross-sections.

```csharp
public enum RibbonAlignment : byte
```

## Values

- `CameraFacing = 0`: Ribbon width faces the active camera position.
- `CustomAxis = 1`: Ribbon normal aligns with a caller-supplied axis (e.g. ground normal for tire skids or blade swing plane).
