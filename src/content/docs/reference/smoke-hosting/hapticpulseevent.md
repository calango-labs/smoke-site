---
title: "HapticPulseEvent"
description: "Standard zero-allocation gamepad vibration pulse published over GameEventBus."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/FeedbackEvents.cs)

Standard zero-allocation gamepad vibration pulse published over [`GameEventBus`](/reference/smoke-hosting/gameeventbus/).

```csharp
public readonly struct HapticPulseEvent : IEquatable<HapticPulseEvent>
```

## Constructors

### HapticPulseEvent(float, float, float)

```csharp
public HapticPulseEvent(float LowFrequency, float HighFrequency, float DurationSeconds)
```

Standard zero-allocation gamepad vibration pulse published over [`GameEventBus`](/reference/smoke-hosting/gameeventbus/).

## Properties

```csharp
public float LowFrequency { get; init; }
public float HighFrequency { get; init; }
public float DurationSeconds { get; init; }
```

## Operators

```csharp
public static bool operator !=(HapticPulseEvent left, HapticPulseEvent right)
public static bool operator ==(HapticPulseEvent left, HapticPulseEvent right)
```
