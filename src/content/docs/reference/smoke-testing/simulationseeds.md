---
title: "SimulationSeeds"
description: "Runs one script with several seeds and keeps the recording of the runs that fail."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](/source/src/Smoke.Testing/SimulationSeeds.cs)

Runs one script with several seeds and keeps the recording of the runs that fail.

```csharp
public static class SimulationSeeds
```

## Methods

### RunAsync&lt;TGame>(ReplayScenario&lt;TGame>, IEnumerable&lt;int>, Action&lt;SimulationRecording&lt;TGame>>, string, IReadOnlyDictionary&lt;string, string>?, GameTestSessionOptions?, int, CancellationToken)

```csharp
public static Task RunAsync<TGame>(ReplayScenario<TGame> scenario, IEnumerable<int> seeds, Action<SimulationRecording<TGame>> script, string runDirectory, IReadOnlyDictionary<string, string>? parameters = null, GameTestSessionOptions? options = null, int maxParallelism = 1, CancellationToken cancellationToken = default) where TGame : Game
```

Runs `script` once per seed, each in a new game, and throws after the last one when any failed.

- `scenario`: Creates the game from [`ReplaySetup.Seed`](/reference/smoke-testing/replaysetup/) and names the state that a replay compares.
- `seeds`: The seeds to try, without repetition.
- `script`: Plays and asserts. It may act only through the recording and its session, so that a replay can repeat it.
- `runDirectory`: Receives one folder per failed seed. Nothing is written for the others.
- `parameters`: Parameters given to every run.
- `options`: Options of every session.
- `maxParallelism`: Sessions that run at once. Raise it only when the game and the script share no mutable state, such as static fields or files. Sessions share only identifier counters of the engine.
- `cancellationToken`: Stops the remaining runs.
- Throws [`SimulationSeedsException`](/reference/smoke-testing/simulationseedsexception/): At least one seed failed.

## Related types

[`GameTestSessionOptions`](/reference/smoke-testing/gametestsessionoptions/)
