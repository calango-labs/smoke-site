---
title: "SimulationRecording<TGame>"
description: "Public class in Smoke.Testing."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](/source/src/Smoke.Testing/SimulationRecording.cs)

```csharp
public sealed class SimulationRecording<TGame> : IAsyncDisposable where TGame : Game
```

## Properties

### Setup

```csharp
public ReplaySetup Setup { get; }
```

The seed and parameters this run was created from.

Signatures without a description:

```csharp
public GameTestSession<TGame> Session { get; }
```

## Methods

```csharp
public static Task<SimulationRecording<TGame>> StartAsync(ReplayScenario<TGame> scenario, ReplaySetup setup, int maxEvents = 100000, GameTestSessionOptions? options = null, int maxBytes = 67108864, CancellationToken cancellationToken = default)
public void Apply(string command, string argument)
public SimulationReplay Finish()
public Task<SimulationReplay> ExportAsync(string runDirectory, CancellationToken cancellationToken = default)
public Task<SimulationReplay> RunAndExportAsync(string runDirectory, Action<SimulationRecording<TGame>> run, CancellationToken cancellationToken = default)
public ValueTask DisposeAsync()
```

## Related types

[`GameTestSessionOptions`](/reference/smoke-testing/gametestsessionoptions/), [`ReplaySetup`](/reference/smoke-testing/replaysetup/), [`SimulationReplay`](/reference/smoke-testing/simulationreplay/)
