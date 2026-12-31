---
title: "SimulationHistorySummary"
description: "Public class in Smoke.Testing."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](/source/src/Smoke.Testing/SimulationReport.cs)

```csharp
public sealed record SimulationHistorySummary : IEquatable<SimulationHistorySummary>
```

## Constructors

```csharp
public SimulationHistorySummary(bool Enabled, int MaxEntries, int RecordedCount, int DroppedCount)
```

## Properties

```csharp
public bool Enabled { get; init; }
public int MaxEntries { get; init; }
public int RecordedCount { get; init; }
public int DroppedCount { get; init; }
```

## Operators

```csharp
public static bool operator !=(SimulationHistorySummary? left, SimulationHistorySummary? right)
public static bool operator ==(SimulationHistorySummary? left, SimulationHistorySummary? right)
```
