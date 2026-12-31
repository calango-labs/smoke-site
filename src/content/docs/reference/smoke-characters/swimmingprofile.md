---
title: "SwimmingProfile"
description: "Depths in metres and speed caps in metres per second for a swimmer."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/SurfaceSwimming.cs)

Depths in metres and speed caps in metres per second for a swimmer.

```csharp
public readonly struct SwimmingProfile : IEquatable<SwimmingProfile>
```

## Constructors

### SwimmingProfile(float, float, float, float, float, float, float, float, float, float, float)

```csharp
public SwimmingProfile(float EnterDepth, float ExitDepth, float FloatDepth, float MinimumDiveDepth, float MinimumSubmersion, float SpeedScale, float MaxSpeed, float DiveSpeed, float AscentSpeed, float MaxSinkSpeed, float MaxRiseSpeed)
```

Depths in metres and speed caps in metres per second for a swimmer.

## Properties

```csharp
public float EnterDepth { get; init; }
public float ExitDepth { get; init; }
public float FloatDepth { get; init; }
public float MinimumDiveDepth { get; init; }
public float MinimumSubmersion { get; init; }
public float SpeedScale { get; init; }
public float MaxSpeed { get; init; }
public float DiveSpeed { get; init; }
public float AscentSpeed { get; init; }
public float MaxSinkSpeed { get; init; }
public float MaxRiseSpeed { get; init; }
public static SwimmingProfile Default { get; }
```

## Methods

### VerticalVelocity(float, float, float, float)

```csharp
public float VerticalVelocity(float feetY, float waterY, float nextGroundY, float waterRiseRate)
```

Floating over a moving surface: the proportional pull of [`SwimmingProfile.VerticalVelocity`](/reference/smoke-characters/swimmingprofile/) plus the surface's own vertical speed, so the swimmer rides the swell instead of trailing it. A rate of zero matches the still-water rule.

Signatures without a description:

```csharp
public bool IsDiving(bool wasDiving, int verticalInput, float waterDepth, float feetBelowSurface)
public float DiveVerticalVelocity(float feetY, float waterY, float groundY, int verticalInput, float deltaSeconds)
public bool IsSwimming(bool wasSwimming, float waterDepth, float feetBelowSurface)
public Vector2 HorizontalVelocity(Vector2 groundVelocity)
public float TargetFeetHeight(float waterY, float groundY)
public float VerticalVelocity(float feetY, float waterY, float nextGroundY)
```

## Operators

```csharp
public static bool operator !=(SwimmingProfile left, SwimmingProfile right)
public static bool operator ==(SwimmingProfile left, SwimmingProfile right)
```
