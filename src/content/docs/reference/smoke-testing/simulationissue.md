---
title: "SimulationIssue"
description: "Structured issue emitted into simulation.json."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Testing/SimulationReport.cs)

Structured issue emitted into `simulation.json`.

```csharp
public sealed record SimulationIssue : IEquatable<SimulationIssue>
```

## Constructors

### SimulationIssue(string, SimulationIssueSeverity, string, string?, IReadOnlyDictionary&lt;string, SimulationDetailValue>?)

```csharp
public SimulationIssue(string Code, SimulationIssueSeverity Severity, string Message, string? EntityId = null, IReadOnlyDictionary<string, SimulationDetailValue>? Details = null)
```

Structured issue emitted into `simulation.json`.

## Properties

```csharp
public string Code { get; init; }
public SimulationIssueSeverity Severity { get; init; }
public string Message { get; init; }
public string? EntityId { get; init; }
public IReadOnlyDictionary<string, SimulationDetailValue>? Details { get; init; }
```

## Operators

```csharp
public static bool operator !=(SimulationIssue? left, SimulationIssue? right)
public static bool operator ==(SimulationIssue? left, SimulationIssue? right)
```

## Related types

[`SimulationDetailValue`](/reference/smoke-testing/simulationdetailvalue/), [`SimulationIssueSeverity`](/reference/smoke-testing/simulationissueseverity/)
