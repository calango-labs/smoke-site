---
title: "FrameStepContext"
description: "Timing slice passed to GameSubsystem.OnUpdate and GameSubsystem.OnLateUpdate."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Hosting/GameStepContexts.cs)

Timing slice passed to [`GameSubsystem.OnUpdate`](/reference/smoke-hosting/gamesubsystem/) and [`GameSubsystem.OnLateUpdate`](/reference/smoke-hosting/gamesubsystem/).

```csharp
public readonly struct FrameStepContext : IEquatable<FrameStepContext>
```

## Constructors

### FrameStepContext(double, double, double, double, double, ulong, ulong, int, bool)

```csharp
public FrameStepContext(double RenderDeltaSeconds, double SimulationDeltaSeconds, double InterpolationAlpha, double TotalRenderTimeSeconds, double TotalSimulationTimeSeconds, ulong FrameIndex, ulong SimulationTick, int FixedStepsExecuted, bool IsSimulationPaused)
```

Timing slice passed to [`GameSubsystem.OnUpdate`](/reference/smoke-hosting/gamesubsystem/) and [`GameSubsystem.OnLateUpdate`](/reference/smoke-hosting/gamesubsystem/).

## Properties

### RenderDeltaSecondsF

```csharp
public float RenderDeltaSecondsF { get; }
```

Time since the previous frame in seconds, after the clock's frame limit. It advances while the simulation is paused.

### SimulationDeltaSecondsF

```csharp
public float SimulationDeltaSecondsF { get; }
```

The frame time given to the simulation in seconds. Zero while paused.

### InterpolationAlphaF

```csharp
public float InterpolationAlphaF { get; }
```

Progress toward the next fixed step, from 0 to 1. Use it to blend the last two simulation states when rendering.

Signatures without a description:

```csharp
public double RenderDeltaSeconds { get; init; }
public double SimulationDeltaSeconds { get; init; }
public double InterpolationAlpha { get; init; }
public double TotalRenderTimeSeconds { get; init; }
public double TotalSimulationTimeSeconds { get; init; }
public ulong FrameIndex { get; init; }
public ulong SimulationTick { get; init; }
public int FixedStepsExecuted { get; init; }
public bool IsSimulationPaused { get; init; }
```

## Operators

```csharp
public static bool operator !=(FrameStepContext left, FrameStepContext right)
public static bool operator ==(FrameStepContext left, FrameStepContext right)
```
