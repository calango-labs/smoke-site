---
title: "CyclicTime"
description: "Wraps and advances a cyclic simulation value."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/CyclicTime.cs)

Wraps and advances a cyclic simulation value.

```csharp
public static class CyclicTime
```

## Methods

```csharp
public static float Wrap(float value, float period)
public static float Advance(float value, float deltaSeconds, float cycleSeconds, float period)
```
