---
title: "VibrationPulse"
description: "Combines time-limited haptic requests for a two-motor controller."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Input`](/reference/smoke-input/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Input/VibrationPulse.cs)

Combines time-limited haptic requests for a two-motor controller.

```csharp
public struct VibrationPulse
```

## Properties

```csharp
public readonly float Left { get; }
public readonly float Right { get; }
public readonly float RemainingSeconds { get; }
```

## Methods

```csharp
public void Trigger(float leftMotor, float rightMotor, float durationSeconds)
public void Step(float renderDeltaSeconds)
```
