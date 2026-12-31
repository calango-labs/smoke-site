---
title: "SimulationTimingSummary"
description: "Public class in Smoke.Testing."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Testing/SimulationReport.cs)

```csharp
public sealed record SimulationTimingSummary : IEquatable<SimulationTimingSummary>
```

## Constructors

```csharp
public SimulationTimingSummary(double FixedStepSeconds, double RequestedSeconds, double SimulatedSeconds, double DiscardedSeconds, double AccumulatedSeconds, double TotalRenderSeconds, bool IsPaused)
```

## Properties

```csharp
public double FixedStepSeconds { get; init; }
public double RequestedSeconds { get; init; }
public double SimulatedSeconds { get; init; }
public double DiscardedSeconds { get; init; }
public double AccumulatedSeconds { get; init; }
public double TotalRenderSeconds { get; init; }
public bool IsPaused { get; init; }
```

## Operators

```csharp
public static bool operator !=(SimulationTimingSummary? left, SimulationTimingSummary? right)
public static bool operator ==(SimulationTimingSummary? left, SimulationTimingSummary? right)
```
