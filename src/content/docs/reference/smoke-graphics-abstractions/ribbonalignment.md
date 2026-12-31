---
title: "RibbonAlignment"
description: "Orientation mode for ribbon cross-sections."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/RibbonTrailSystem.cs)

Orientation mode for ribbon cross-sections.

```csharp
public enum RibbonAlignment : byte
```

## Values

- `CameraFacing = 0`: Ribbon width faces the active camera position.
- `CustomAxis = 1`: Ribbon normal aligns with a caller-supplied axis (e.g. ground normal for tire skids or blade swing plane).
