---
title: "AimSwaySampler"
description: "Samples coherent drift and tremor with caller-supplied angular amplitudes and frequencies."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/AimSwaySampler.cs)

Samples coherent drift and tremor with caller-supplied angular amplitudes and frequencies.

```csharp
public static class AimSwaySampler
```

## Methods

```csharp
public static Vector2 Sample(float timeSeconds, Vector2 driftRadians, Vector2 tremorRadians, Vector2 driftHz, Vector2 tremorHz)
```
