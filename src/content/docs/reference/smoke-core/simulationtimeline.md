---
title: "SimulationTimeline"
description: "Monotonic simulation timeline with explicit microsecond units, pause control, drift-free fractional second advancement, and direct fast-forward jumps decoupled from fixed-step physics loops."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Core`](/reference/smoke-core/), assembly `Smoke.Core`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Core/SimulationTimeline.cs)

Monotonic simulation timeline with explicit microsecond units, pause control, drift-free fractional second advancement, and direct fast-forward jumps decoupled from fixed-step physics loops.

```csharp
public sealed class SimulationTimeline
```

## Constructors

```csharp
public SimulationTimeline(SimulationTime initialTime = default, bool isPaused = false)
```

## Properties

```csharp
public SimulationTime CurrentTime { get; }
public bool IsPaused { get; }
```

## Methods

### Advance(SimulationTime)

```csharp
public SimulationTime Advance(SimulationTime delta)
```

Advances the timeline by `delta` when not paused. Returns the applied delta (zero when paused).

### AdvanceSeconds(double)

```csharp
public SimulationTime AdvanceSeconds(double deltaSeconds)
```

Advances the timeline by a non-negative floating-point duration in seconds when not paused, retaining sub-microsecond remainders so repeated fixed steps do not drift.

### AdvanceFrom(in SimulationFrameStep)

```csharp
public SimulationTime AdvanceFrom(in SimulationFrameStep frameStep)
```

Advances the timeline by the fixed simulation steps completed in `frameStep`, honoring both the frame step pause state and this timeline's pause state.

### FastForward(SimulationTime, bool)

```csharp
public SimulationTime FastForward(SimulationTime delta, bool allowWhilePaused = false)
```

Jumps the timeline forward by `delta` without stepping a fixed-step physics loop. By default respects [`SimulationTimeline.IsPaused`](/reference/smoke-core/simulationtimeline/); pass `allowWhilePaused` to skip time while paused.

Signatures without a description:

```csharp
public void Pause()
public void Resume()
public void SetPaused(bool paused)
public SimulationTimelineSnapshot CaptureSnapshot()
public void Restore(in SimulationTimelineSnapshot snapshot)
public void Restore(SimulationTime currentTime, bool isPaused = false)
public void Reset()
```

## Related types

[`SimulationFrameStep`](/reference/smoke-core/simulationframestep/), [`SimulationTime`](/reference/smoke-core/simulationtime/), [`SimulationTimelineSnapshot`](/reference/smoke-core/simulationtimelinesnapshot/)
