---
title: "PhysicalInfluenceTrack"
description: "Allocation-free (after construction) per-slot temporal envelope controller for physical influence weights in [0, 1]."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/PhysicalInfluenceTrack.cs)

Allocation-free (after construction) per-slot temporal envelope controller for physical influence weights in \[0, 1\]. Supports independent attack, hold, release, smooth fade, interruption, and re-triggering without coupling visual blend weights, motor strength, or dynamic body mode.

```csharp
public sealed class PhysicalInfluenceTrack
```

## Constructors

```csharp
public PhysicalInfluenceTrack(int slotCount)
```

## Properties

### HasActiveWeights

```csharp
public bool HasActiveWeights { get; }
```

True when any slot has a non-zero weight or an active envelope transition.

Signatures without a description:

```csharp
public int SlotCount { get; }
public ReadOnlySpan<float> Weights { get; }
```

## Methods

### Trigger(int, float, float, float, float)

```csharp
public void Trigger(int slot, float peakWeight, float attackSeconds, float holdSeconds, float releaseSeconds)
```

Triggers an attack-hold-release influence envelope on `slot` starting from its current weight.

### BeginFadeTo(int, float, float)

```csharp
public void BeginFadeTo(int slot, float targetWeight, float durationSeconds)
```

Smoothly fades `slot` from its current weight to `targetWeight` over `durationSeconds`.

### SetImmediate(int, float)

```csharp
public void SetImmediate(int slot, float weight)
```

Immediately sets `slot` to `weight` and cancels any running envelope.

### Interrupt(int)

```csharp
public void Interrupt(int slot)
```

Cancels any running envelope on `slot` while preserving its current weight.

### Reset()

```csharp
public void Reset()
```

Resets all slots to zero weight and idle phase.

### Step(float)

```csharp
public void Step(float deltaSeconds)
```

Advances all active slot envelopes by `deltaSeconds` (handles multi-phase steps cleanly).
