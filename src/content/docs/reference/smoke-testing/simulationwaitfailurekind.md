---
title: "SimulationWaitFailureKind"
description: "Distinguishes why a bounded GameTestSession.RunUntil wait failed."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](/source/src/Smoke.Testing/SimulationProgressRule.cs)

Distinguishes why a bounded [`GameTestSession.RunUntil`](/reference/smoke-testing/gametestsession-1/) wait failed.

```csharp
public enum SimulationWaitFailureKind
```

## Values

- `Timeout = 0`: The frame, simulation-step, or simulated-time budget expired before the condition was met.
- `NoProgress = 1`: The progress metric failed to improve by at least [`SimulationProgressRule.MinDelta`](/reference/smoke-testing/simulationprogressrule-1/) within the stall window.
- `InvalidProgress = 2`: The progress selector produced a non-finite value (NaN or Infinity).
- `NoPath = 3`: No way to the destination of a [`ScriptedPlayer<TGame>`](/reference/smoke-testing/scriptedplayer-1/) exists.
