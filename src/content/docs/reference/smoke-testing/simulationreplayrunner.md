---
title: "SimulationReplayRunner"
description: "Public class in Smoke.Testing."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Testing/SimulationReplayRunner.cs)

```csharp
public static class SimulationReplayRunner
```

## Methods

```csharp
public static Task<ReplayResult> RunAsync<TGame>(SimulationReplay replay, ReplayScenario<TGame> scenario, CancellationToken cancellationToken = default, string? untilCheckpoint = null, int maxSteps = 1000000, double maxSeconds = 3600, string? runDirectory = null) where TGame : Game
```

## Related types

[`ReplayResult`](/reference/smoke-testing/replayresult/), [`SimulationReplay`](/reference/smoke-testing/simulationreplay/)
