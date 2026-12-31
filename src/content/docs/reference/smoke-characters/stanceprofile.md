---
title: "StanceProfile"
description: "Gameplay and camera modifiers associated with a MovementStance."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Characters/MovementStance.cs)

Gameplay and camera modifiers associated with a [`MovementStance`](/reference/smoke-characters/movementstance/).

```csharp
public readonly struct StanceProfile : IEquatable<StanceProfile>
```

## Constructors

### StanceProfile(float, float, float, float)

```csharp
public StanceProfile(float SpeedMultiplier, float NoiseMultiplier, float VisibilityMultiplier, float CameraHeightOffset)
```

Gameplay and camera modifiers associated with a [`MovementStance`](/reference/smoke-characters/movementstance/).

## Properties

```csharp
public float SpeedMultiplier { get; init; }
public float NoiseMultiplier { get; init; }
public float VisibilityMultiplier { get; init; }
public float CameraHeightOffset { get; init; }
public static StanceProfile Crouched { get; }
public static StanceProfile Standing { get; }
public static StanceProfile Sprinting { get; }
```

## Methods

### For(MovementStance)

```csharp
public static StanceProfile For(MovementStance stance)
```

Returns the profile corresponding to `stance`.

## Operators

```csharp
public static bool operator !=(StanceProfile left, StanceProfile right)
public static bool operator ==(StanceProfile left, StanceProfile right)
```

## Related types

[`MovementStance`](/reference/smoke-characters/movementstance/)
