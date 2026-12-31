---
title: "ObservationAge"
description: "Queries tick-based observation freshness without unsigned underflow."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Perception`](/reference/smoke-perception/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Perception/ObservationAge.cs)

Queries tick-based observation freshness without unsigned underflow.

```csharp
public static class ObservationAge
```

## Methods

```csharp
public static bool IsExpired(uint observationTick, uint currentTick, uint lifetimeTicks)
public static bool IsContinuous(uint previousTick, uint nextTick, uint continuityTicks)
```
