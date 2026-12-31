---
title: "ReplayScenario<TGame>"
description: "Public class in Smoke.Testing."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Testing/SimulationReplay.cs)

```csharp
public sealed record ReplayScenario<TGame> : IEquatable<ReplayScenario<TGame>> where TGame : Game
```

## Constructors

```csharp
public ReplayScenario(string Scenario, Func<ReplaySetup, TGame> Create, Func<GameTestSession<TGame>, IReadOnlyDictionary<string, ReplayValue>> Observe, string? ContentVersion = null, Action<TGame, string, string>? Apply = null, Func<GameTestSession<TGame>, string, byte[]>? Inspect = null, Func<GameTestSession<TGame>, string, byte[]>? CapturePng = null)
```

## Properties

```csharp
public string Scenario { get; init; }
public Func<ReplaySetup, TGame> Create { get; init; }
public Func<GameTestSession<TGame>, IReadOnlyDictionary<string, ReplayValue>> Observe { get; init; }
public string? ContentVersion { get; init; }
public Action<TGame, string, string>? Apply { get; init; }
public Func<GameTestSession<TGame>, string, byte[]>? Inspect { get; init; }
public Func<GameTestSession<TGame>, string, byte[]>? CapturePng { get; init; }
```

## Operators

```csharp
public static bool operator !=(ReplayScenario<TGame>? left, ReplayScenario<TGame>? right)
public static bool operator ==(ReplayScenario<TGame>? left, ReplayScenario<TGame>? right)
```

## Related types

[`ReplaySetup`](/reference/smoke-testing/replaysetup/), [`ReplayValue`](/reference/smoke-testing/replayvalue/)
