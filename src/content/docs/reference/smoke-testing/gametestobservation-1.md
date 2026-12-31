---
title: "GameTestObservation<TGame>"
description: "Per-advance observation passed to a one-shot callback without registering permanent host hooks."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Testing/SimulationAdvanceResult.cs)

Per-advance observation passed to a one-shot callback without registering permanent host hooks.

```csharp
public readonly struct GameTestObservation<TGame> : IEquatable<GameTestObservation<TGame>> where TGame : Game
```

## Constructors

### GameTestObservation(TGame, ApplicationWindow, SimulationClock, ulong, ulong, SimulationAdvanceResult)

```csharp
public GameTestObservation(TGame Game, ApplicationWindow Window, SimulationClock Clock, ulong FrameIndex, ulong SimulationStep, SimulationAdvanceResult Advance)
```

Per-advance observation passed to a one-shot callback without registering permanent host hooks.

## Properties

```csharp
public TGame Game { get; init; }
public ApplicationWindow Window { get; init; }
public SimulationClock Clock { get; init; }
public ulong FrameIndex { get; init; }
public ulong SimulationStep { get; init; }
public SimulationAdvanceResult Advance { get; init; }
```

## Operators

```csharp
public static bool operator !=(GameTestObservation<TGame> left, GameTestObservation<TGame> right)
public static bool operator ==(GameTestObservation<TGame> left, GameTestObservation<TGame> right)
```

## Related types

[`ApplicationWindow`](/reference/smoke/applicationwindow/), [`SimulationClock`](/reference/smoke-core/simulationclock/), [`SimulationAdvanceResult`](/reference/smoke-testing/simulationadvanceresult/)
