---
title: "AnalogAxisStepper"
description: "Zero-allocation 2D analog stick/axis stepper that converts sustained deflection into discrete grid/menu steps with an initial edge and a configurable repeat interval."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Platform`](/reference/smoke-platform/), assembly `Smoke.Platform`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Platform/InputHelpers.cs)

Zero-allocation 2D analog stick/axis stepper that converts sustained deflection into discrete grid/menu steps with an initial edge and a configurable repeat interval. Uses UI-grid Y-down convention for `stepY`: positive stick Y (+1 up) yields `stepY = -1`.

```csharp
public struct AnalogAxisStepper
```

## Fields

```csharp
public const float DefaultStepThreshold = 0.55
public const float DefaultResetThreshold = 0.3
public const float DefaultRepeatIntervalSeconds = 0.22
```

## Methods

```csharp
public void Reset()
public void Step(Vector2 axis, float deltaSeconds, out int stepX, out int stepY, float stepThreshold = 0.55, float resetThreshold = 0.3, float repeatIntervalSeconds = 0.22)
```
