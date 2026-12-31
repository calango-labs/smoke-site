---
title: "SimulationProgressRule<TGame>"
description: "Game-supplied progress criterion for detecting stalled objectives during bounded simulation waits."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Testing/SimulationProgressRule.cs)

Game-supplied progress criterion for detecting stalled objectives during bounded simulation waits. Keeps gameplay policy (distance, score, waypoint metric) in the caller while letting [`GameTestSession<TGame>`](/reference/smoke-testing/gametestsession-1/) fail early with reproducible diagnostics.

```csharp
public sealed record SimulationProgressRule<TGame> : IEquatable<SimulationProgressRule<TGame>> where TGame : Game
```

## Constructors

### SimulationProgressRule(Func&lt;TGame, double>, SimulationProgressDirection, double, int?, double?, int?, string?, string?)

```csharp
public SimulationProgressRule(Func<TGame, double> Selector, SimulationProgressDirection Direction = SimulationProgressDirection.Decreasing, double MinDelta = 0.001, int? MaxStallSteps = null, double? MaxStallSimulatedSeconds = null, int? MaxStallFrames = null, string? MetricName = null, string? EntityId = null)
```

Game-supplied progress criterion for detecting stalled objectives during bounded simulation waits. Keeps gameplay policy (distance, score, waypoint metric) in the caller while letting [`GameTestSession<TGame>`](/reference/smoke-testing/gametestsession-1/) fail early with reproducible diagnostics.

## Properties

```csharp
public Func<TGame, double> Selector { get; init; }
public SimulationProgressDirection Direction { get; init; }
public double MinDelta { get; init; }
public int? MaxStallSteps { get; init; }
public double? MaxStallSimulatedSeconds { get; init; }
public int? MaxStallFrames { get; init; }
public string? MetricName { get; init; }
public string? EntityId { get; init; }
```

## Operators

```csharp
public static bool operator !=(SimulationProgressRule<TGame>? left, SimulationProgressRule<TGame>? right)
public static bool operator ==(SimulationProgressRule<TGame>? left, SimulationProgressRule<TGame>? right)
```

## Related types

[`SimulationProgressDirection`](/reference/smoke-testing/simulationprogressdirection/)
