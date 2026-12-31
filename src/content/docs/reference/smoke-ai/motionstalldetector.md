---
title: "MotionStallDetector"
description: "Detects sustained lack of progress in the requested direction."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.AI`](/reference/smoke-ai/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/AI/MotionStallDetector.cs)

Detects sustained lack of progress in the requested direction.

```csharp
public struct MotionStallDetector
```

## Methods

```csharp
public bool Observe(Vector2 requested, Vector2 actual, float deltaSeconds, float minimumRequestSquared, float minimumProgressRatio, float timeoutSeconds)
```
