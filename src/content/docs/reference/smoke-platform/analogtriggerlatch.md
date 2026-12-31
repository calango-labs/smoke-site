---
title: "AnalogTriggerLatch"
description: "Zero-allocation Schmitt-trigger hysteresis latch for converting an analog axis/trigger into clean digital press edges."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Platform`](/reference/smoke-platform/), assembly `Smoke.Platform`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Platform/InputHelpers.cs)

Zero-allocation Schmitt-trigger hysteresis latch for converting an analog axis/trigger into clean digital press edges.

```csharp
public struct AnalogTriggerLatch
```

## Fields

```csharp
public const float DefaultPressThreshold = 0.35
public const float DefaultReleaseThreshold = 0.2
```

## Properties

```csharp
public readonly bool IsDown { get; }
```

## Methods

```csharp
public void Reset()
public bool Update(float value, float pressThreshold = 0.35, float releaseThreshold = 0.2)
```
