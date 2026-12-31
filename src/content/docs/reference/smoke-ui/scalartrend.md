---
title: "ScalarTrend"
description: "Smoothed rate of change per minute from simulation samples."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/UI/ScalarTrend.cs)

Smoothed rate of change per minute from simulation samples.

```csharp
public struct ScalarTrend
```

## Methods

```csharp
public bool Sample(float value, float deltaSeconds, float smoothingSeconds)
public readonly sbyte Level(float low, float medium, float high)
```
