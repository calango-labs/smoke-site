---
title: "OrbitalFlockConfig"
description: "Tuning parameters for OrbitalFlockSimulator."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/OrbitalFlockSimulator.cs)

Tuning parameters for [`OrbitalFlockSimulator`](/reference/smoke-world/orbitalflocksimulator/).

```csharp
public readonly struct OrbitalFlockConfig : IEquatable<OrbitalFlockConfig>
```

## Constructors

```csharp
public OrbitalFlockConfig()
```

## Properties

```csharp
public static OrbitalFlockConfig Default { get; }
public float TargetAltitudeMeters { get; init; }
public float OrbitRadiusMeters { get; init; }
public float AngularSpeedRadiansPerSecond { get; init; }
public float AscendDurationSeconds { get; init; }
public float DisperseDurationSeconds { get; init; }
public float DisperseClimbMeters { get; init; }
public float CallIntervalMinSeconds { get; init; }
public float CallIntervalMaxSeconds { get; init; }
public int DefaultBirdsPerFlock { get; init; }
```

## Methods

### Validate()

```csharp
public void Validate()
```

Validates all configuration parameters.

## Operators

```csharp
public static bool operator !=(OrbitalFlockConfig left, OrbitalFlockConfig right)
public static bool operator ==(OrbitalFlockConfig left, OrbitalFlockConfig right)
```
