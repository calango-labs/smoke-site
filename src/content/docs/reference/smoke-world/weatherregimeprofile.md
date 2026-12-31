---
title: "WeatherRegimeProfile"
description: "Data-driven description of a single atmospheric weather regime."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/WeatherContracts.cs)

Data-driven description of a single atmospheric weather regime.

```csharp
public readonly struct WeatherRegimeProfile : IEquatable<WeatherRegimeProfile>
```

## Constructors

### WeatherRegimeProfile(byte, float, float, float, float, bool)

```csharp
public WeatherRegimeProfile(byte Id, float TemperatureOffsetC, float RainIntensity, float WindSpeedOffsetMps, float OvercastFactor, bool IsPrecipitation)
```

Data-driven description of a single atmospheric weather regime.

## Properties

```csharp
public byte Id { get; init; }
public float TemperatureOffsetC { get; init; }
public float RainIntensity { get; init; }
public float WindSpeedOffsetMps { get; init; }
public float OvercastFactor { get; init; }
public bool IsPrecipitation { get; init; }
```

## Operators

```csharp
public static bool operator !=(WeatherRegimeProfile left, WeatherRegimeProfile right)
public static bool operator ==(WeatherRegimeProfile left, WeatherRegimeProfile right)
```
