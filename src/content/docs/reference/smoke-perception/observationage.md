---
title: "ObservationAge"
description: "Queries tick-based observation freshness without unsigned underflow."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Perception`](/reference/smoke-perception/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Perception/ObservationAge.cs)

Queries tick-based observation freshness without unsigned underflow.

```csharp
public static class ObservationAge
```

## Methods

```csharp
public static bool IsExpired(uint observationTick, uint currentTick, uint lifetimeTicks)
public static bool IsContinuous(uint previousTick, uint nextTick, uint continuityTicks)
```
