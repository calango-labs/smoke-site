---
title: "ScalarTrend"
description: "Smoothed rate of change per minute from simulation samples."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/UI/ScalarTrend.cs)

Smoothed rate of change per minute from simulation samples.

```csharp
public struct ScalarTrend
```

## Methods

```csharp
public bool Sample(float value, float deltaSeconds, float smoothingSeconds)
public readonly sbyte Level(float low, float medium, float high)
```
