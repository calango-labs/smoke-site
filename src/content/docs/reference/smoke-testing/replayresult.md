---
title: "ReplayResult"
description: "Public class in Smoke.Testing."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](/source/src/Smoke.Testing/SimulationReplayRunner.cs)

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
