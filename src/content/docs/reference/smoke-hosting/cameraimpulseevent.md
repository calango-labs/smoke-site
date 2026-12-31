---
title: "CameraImpulseEvent"
description: "Standard zero-allocation camera impulse/shake published over GameEventBus."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/FeedbackEvents.cs)

Standard zero-allocation camera impulse/shake published over [`GameEventBus`](/reference/smoke-hosting/gameeventbus/).

```csharp
public readonly struct CameraImpulseEvent : IEquatable<CameraImpulseEvent>
```

## Constructors

### CameraImpulseEvent(float, float, float)

```csharp
public CameraImpulseEvent(float DurationSeconds, float Intensity, float PitchKickRadians = 0)
```

Standard zero-allocation camera impulse/shake published over [`GameEventBus`](/reference/smoke-hosting/gameeventbus/).

## Properties

```csharp
public float DurationSeconds { get; init; }
public float Intensity { get; init; }
public float PitchKickRadians { get; init; }
```

## Operators

```csharp
public static bool operator !=(CameraImpulseEvent left, CameraImpulseEvent right)
public static bool operator ==(CameraImpulseEvent left, CameraImpulseEvent right)
```
