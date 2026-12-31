---
title: "ReplayResult"
description: "Public class in Smoke.Testing."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Testing/SimulationReplayRunner.cs)

```csharp
public sealed record ReplayResult : IEquatable<ReplayResult>
```

## Constructors

```csharp
public ReplayResult(SimulationReport Report, ReplayDifference? Difference, string? Limitation)
```

## Properties

```csharp
public SimulationReport Report { get; init; }
public ReplayDifference? Difference { get; init; }
public string? Limitation { get; init; }
public bool Matched { get; }
public bool ReproducedFault { get; init; }
```

## Operators

```csharp
public static bool operator !=(ReplayResult? left, ReplayResult? right)
public static bool operator ==(ReplayResult? left, ReplayResult? right)
```

## Related types

[`ReplayDifference`](/reference/smoke-testing/replaydifference/), [`SimulationReport`](/reference/smoke-testing/simulationreport/)
