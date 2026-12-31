---
title: "GameTestSessionOptions"
description: "Configuration for a headless GameTestSession<TGame>."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Testing/GameTestSessionOptions.cs)

Configuration for a headless [`GameTestSession<TGame>`](/reference/smoke-testing/gametestsession-1/).

```csharp
public sealed class GameTestSessionOptions
```

## Constructors

```csharp
public GameTestSessionOptions()
```

## Fields

```csharp
public const int DefaultMaxCommandHistoryEntries = 256
```

## Properties

### GameOptions

```csharp
public GameOptions? GameOptions { get; set; }
```

Real game options passed to [`GameWindow`](/reference/smoke/gamewindow/) before `LoadAsync`.

### FixedStepSeconds

```csharp
public double? FixedStepSeconds { get; set; }
```

Optional fixed-step override for the host [`SimulationClock`](/reference/smoke-core/simulationclock/).

### MaxCatchUpSteps

```csharp
public int? MaxCatchUpSteps { get; set; }
```

Optional catch-up step limit override for the host [`SimulationClock`](/reference/smoke-core/simulationclock/).

### MaxFrameDeltaSeconds

```csharp
public double? MaxFrameDeltaSeconds { get; set; }
```

Optional per-frame delta clamp override for the host [`SimulationClock`](/reference/smoke-core/simulationclock/).

### RecordCommandHistory

```csharp
public bool RecordCommandHistory { get; set; }
```

Enables bounded command history recording inside this test session only.

### MaxCommandHistoryEntries

```csharp
public int MaxCommandHistoryEntries { get; set; }
```

Maximum command entries retained in the session ring buffer when history is enabled.

### Scenario

```csharp
public string? Scenario { get; set; }
```

Optional scenario identifier used when automatically exporting load-failure evidence.

### DefaultCheckpoint

```csharp
public string? DefaultCheckpoint { get; set; }
```

Optional default checkpoint identifier used when automatically exporting load-failure evidence.

### EvidenceRunDirectory

```csharp
public string? EvidenceRunDirectory { get; set; }
```

Optional exclusive run directory for automatic `simulation.json` export on load failure. Any I/O error while saving evidence is reported through [`GameTestSessionOptions.OnEvidenceExportError`](/reference/smoke-testing/gametestsessionoptions/) and never masks the original exception.

### OnEvidenceExportError

```csharp
public Action<Exception>? OnEvidenceExportError { get; set; }
```

Optional observer invoked if saving failure evidence fails.

### Seed

```csharp
public int? Seed { get; set; }
```

Optional deterministic seed recorded in `simulation.json` for reproducible re-runs.

### Parameters

```csharp
public IReadOnlyDictionary<string, string>? Parameters { get; set; }
```

Optional key/value scenario parameters recorded in `simulation.json` for reproducible re-runs.

## Related types

[`GameOptions`](/reference/smoke/gameoptions/)
