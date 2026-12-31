---
title: "MotionStallDetector"
description: "Detects sustained lack of progress in the requested direction."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.AI`](/reference/smoke-ai/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/AI/MotionStallDetector.cs)

Detects sustained lack of progress in the requested direction.

```csharp
public struct MotionStallDetector
```

## Methods

```csharp
public bool Observe(Vector2 requested, Vector2 actual, float deltaSeconds, float minimumRequestSquared, float minimumProgressRatio, float timeoutSeconds)
```
