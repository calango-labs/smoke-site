---
title: "FixedStepContext"
description: "Timing slice passed to GameSubsystem.OnFixedUpdate for one deterministic simulation step."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/GameStepContexts.cs)

Timing slice passed to [`GameSubsystem.OnFixedUpdate`](/reference/smoke-hosting/gamesubsystem/) for one deterministic simulation step.

```csharp
public readonly struct FixedStepContext : IEquatable<FixedStepContext>
```

## Constructors

### FixedStepContext(double, double, ulong, int, int)

```csharp
public FixedStepContext(double StepSeconds, double TotalSimulationTimeSeconds, ulong SimulationTick, int StepIndexInFrame, int TotalStepsInFrame)
```

Timing slice passed to [`GameSubsystem.OnFixedUpdate`](/reference/smoke-hosting/gamesubsystem/) for one deterministic simulation step.

## Properties

### StepSecondsF

```csharp
public float StepSecondsF { get; }
```

The constant step duration in seconds, in single precision.

Signatures without a description:

```csharp
public double StepSeconds { get; init; }
public double TotalSimulationTimeSeconds { get; init; }
public ulong SimulationTick { get; init; }
public int StepIndexInFrame { get; init; }
public int TotalStepsInFrame { get; init; }
```

## Operators

```csharp
public static bool operator !=(FixedStepContext left, FixedStepContext right)
public static bool operator ==(FixedStepContext left, FixedStepContext right)
```
