---
title: "SimulationProgressDirection"
description: "Direction in which a game-supplied progress metric must move to count as progress."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](/source/src/Smoke.Testing/SimulationProgressRule.cs)

Direction in which a game-supplied progress metric must move to count as progress.

```csharp
public enum SimulationProgressDirection
```

## Values

- `Decreasing = 0`: Lower values represent progress (for example, distance to a target).
- `Increasing = 1`: Higher values represent progress (for example, completion fraction or score).
