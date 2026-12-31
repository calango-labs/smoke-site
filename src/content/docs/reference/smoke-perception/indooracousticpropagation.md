---
title: "IndoorAcousticPropagation"
description: "Indoor acoustic pressure, external propagation scaling, and early-reflection send derived from enclosure geometry."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Perception`](/reference/smoke-perception/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Perception/InteriorAcoustics.cs)

Indoor acoustic pressure, external propagation scaling, and early-reflection send derived from enclosure geometry.

```csharp
public readonly struct IndoorAcousticPropagation : IEquatable<IndoorAcousticPropagation>
```

## Constructors

### IndoorAcousticPropagation(float, float, float, float)

```csharp
public IndoorAcousticPropagation(float PerceivedPressureMultiplier, float EffectivePropagationRadiusMeters, float EffectiveIntensity, float EarlyReflectionSend01)
```

Indoor acoustic pressure, external propagation scaling, and early-reflection send derived from enclosure geometry.

## Properties

```csharp
public float PerceivedPressureMultiplier { get; init; }
public float EffectivePropagationRadiusMeters { get; init; }
public float EffectiveIntensity { get; init; }
public float EarlyReflectionSend01 { get; init; }
```

## Operators

```csharp
public static bool operator !=(IndoorAcousticPropagation left, IndoorAcousticPropagation right)
public static bool operator ==(IndoorAcousticPropagation left, IndoorAcousticPropagation right)
```
