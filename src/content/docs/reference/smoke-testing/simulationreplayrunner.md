---
title: "SimulationReplayRunner"
description: "Public class in Smoke.Testing."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](/source/src/Smoke.Testing/SimulationReplayRunner.cs)

```csharp
public static class SimulationReplayRunner
```

## Methods

```csharp
public static Task<ReplayResult> RunAsync<TGame>(SimulationReplay replay, ReplayScenario<TGame> scenario, CancellationToken cancellationToken = default, string? untilCheckpoint = null, int maxSteps = 1000000, double maxSeconds = 3600, string? runDirectory = null) where TGame : Game
```

## Related types

[`ReplayResult`](/reference/smoke-testing/replayresult/), [`SimulationReplay`](/reference/smoke-testing/simulationreplay/)
