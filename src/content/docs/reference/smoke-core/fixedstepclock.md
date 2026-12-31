---
title: "FixedStepClock"
description: "Fixed-timestep accumulator clock with catch-up clamping and render interpolation alpha."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Core`](/reference/smoke-core/), assembly `Smoke.Core`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Core/FixedStepClock.cs)

Fixed-timestep accumulator clock with catch-up clamping and render interpolation alpha.

```csharp
public sealed class FixedStepClock
```

## Constructors

### FixedStepClock(double, int, bool)

```csharp
public FixedStepClock(double stepSeconds, int maxCatchUpSteps = 5, bool primeFirstStep = false)
```

Creates a clock that emits steps of `stepSeconds` and never more than `maxCatchUpSteps` per call.

- `stepSeconds`: The finite, positive duration of one step.
- `maxCatchUpSteps`: The most steps one call returns; time beyond it is dropped, so a hitch or a debugger pause cannot make the caller spiral through catch-up.
- `primeFirstStep`: When true, the first call after construction or [`FixedStepClock.Reset`](/reference/smoke-core/fixedstepclock/) returns exactly one step whatever the elapsed time, so a scene is posed before time starts accumulating.

## Properties

### Alpha

```csharp
public double Alpha { get; }
```

Fractional remainder in \[0, 1) between the last completed fixed step and the next.

Signatures without a description:

```csharp
public double StepSeconds { get; }
public int MaxCatchUpSteps { get; }
public double AccumulatedSeconds { get; }
```

## Methods

### Reset()

```csharp
public void Reset()
```

Clears accumulated time and timestamp history (e.g., after pause or window minimize).

### TakeSteps(bool)

```csharp
public int TakeSteps(bool active)
```

Samples wall-clock elapsed time since the previous call and returns how many fixed steps are due.

### TakeSteps(double)

```csharp
public int TakeSteps(double elapsedSeconds)
```

Advances the accumulator by an explicit elapsed duration and returns how many fixed steps are due. With `primeFirstStep`, the first call after construction or [`FixedStepClock.Reset`](/reference/smoke-core/fixedstepclock/) returns one step and ignores the duration.
