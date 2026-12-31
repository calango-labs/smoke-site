---
title: "SimulationDetailValue"
description: "Trim-safe typed value for structured issue details in simulation.json."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Testing/SimulationReport.cs)

Trim-safe typed value for structured issue details in `simulation.json`.

```csharp
public readonly struct SimulationDetailValue
```

## Properties

```csharp
public SimulationDetailKind Kind { get; }
public static SimulationDetailValue Null { get; }
```

## Methods

```csharp
public static SimulationDetailValue FromBool(bool value)
public static SimulationDetailValue FromInt64(long value)
public static SimulationDetailValue FromUInt64(ulong value)
public static SimulationDetailValue FromDouble(double value)
public static SimulationDetailValue FromString(string? value)
public static SimulationDetailValue FromVector3(Vector3 value)
```

## Related types

[`SimulationDetailKind`](/reference/smoke-testing/simulationdetailkind/)
