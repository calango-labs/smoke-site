---
title: "MountedSpotlightProfile"
description: "Tunable physical envelope and damping parameters for a body-mounted spotlight."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/MountedSpotlightController.cs)

Tunable physical envelope and damping parameters for a body-mounted spotlight.

```csharp
public readonly struct MountedSpotlightProfile : IEquatable<MountedSpotlightProfile>
```

## Constructors

### MountedSpotlightProfile(float, float, float, float, float, float, float)

```csharp
public MountedSpotlightProfile(float ExplorationTiltRadians, float MaxYawCorrectionRadians, float MaxPitchDownRadians, float MaxPitchUpRadians, float DirectionSmoothingSeconds, float AimBlendSeconds, float MinAimDistanceMeters = 1.25)
```

Tunable physical envelope and damping parameters for a body-mounted spotlight.

## Properties

```csharp
public float ExplorationTiltRadians { get; init; }
public float MaxYawCorrectionRadians { get; init; }
public float MaxPitchDownRadians { get; init; }
public float MaxPitchUpRadians { get; init; }
public float DirectionSmoothingSeconds { get; init; }
public float AimBlendSeconds { get; init; }
public float MinAimDistanceMeters { get; init; }
```

## Methods

```csharp
public void Validate()
```

## Operators

```csharp
public static bool operator !=(MountedSpotlightProfile left, MountedSpotlightProfile right)
public static bool operator ==(MountedSpotlightProfile left, MountedSpotlightProfile right)
```
