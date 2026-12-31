---
title: "SimulationWaitFailureKind"
description: "Distinguishes why a bounded GameTestSession.RunUntil wait failed."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Testing/SimulationProgressRule.cs)

Distinguishes why a bounded [`GameTestSession.RunUntil`](/reference/smoke-testing/gametestsession-1/) wait failed.

```csharp
public enum SimulationWaitFailureKind
```

## Values

- `Timeout = 0`: The frame, simulation-step, or simulated-time budget expired before the condition was met.
- `NoProgress = 1`: The progress metric failed to improve by at least [`SimulationProgressRule.MinDelta`](/reference/smoke-testing/simulationprogressrule-1/) within the stall window.
- `InvalidProgress = 2`: The progress selector produced a non-finite value (NaN or Infinity).
