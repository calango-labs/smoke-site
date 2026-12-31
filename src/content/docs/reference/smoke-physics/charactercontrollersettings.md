---
title: "CharacterControllerSettings"
description: "Shape and movement limits for a CharacterController."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/CharacterControllerSettings.cs)

Shape and movement limits for a [`CharacterController`](/reference/smoke-physics/charactercontroller/). Distances are meters, speeds meters per second.

```csharp
public sealed record CharacterControllerSettings : IEquatable<CharacterControllerSettings>
```

The character stands upright along world +Y. [`CharacterControllerSettings.Height`](/reference/smoke-physics/charactercontrollersettings/) includes both hemispheres.

## Constructors

```csharp
public CharacterControllerSettings()
```

## Properties

### Radius

```csharp
public float Radius { get; init; }
```

Capsule radius. A collider closer than this to the capsule axis blocks the character.

### Height

```csharp
public float Height { get; init; }
```

Total capsule height from the feet to the top of the head. Must exceed twice the radius.

### MaxStepHeight

```csharp
public float MaxStepHeight { get; init; }
```

The tallest ledge above the feet the character climbs while grounded. Must be below the radius.

### MaxSlopeDegrees

```csharp
public float MaxSlopeDegrees { get; init; }
```

The steepest surface, in degrees from horizontal, that supports the character. Steeper surfaces block horizontal movement and the character slides down them.

### GroundSnapDistance

```csharp
public float GroundSnapDistance { get; init; }
```

How far below the feet a grounded character searches for ground to stay attached when walking down slopes and steps.

### JumpSpeed

```csharp
public float JumpSpeed { get; init; }
```

The upward speed a jump request sets while grounded. Zero disables jumping.

### PushForce

```csharp
public float PushForce { get; init; }
```

The horizontal force, in newtons, applied to a dynamic body the character walks into. Zero disables pushing.

### EnableCharacterContacts

```csharp
public bool EnableCharacterContacts { get; init; }
```

Includes the capsule in contacts with opted-in characters and allows moving dynamic bodies to displace it.

### VehicleContactMassKg

```csharp
public float VehicleContactMassKg { get; init; }
```

Effective mass in kilograms when momentum is exchanged with a vehicle.

### ContactSkin

```csharp
public float ContactSkin { get; init; }
```

The separation the character keeps from colliders so that sweeps start outside them.

Queries use a capsule shrunk by this distance, so the nominal capsule still touches what it stands on.

## Operators

```csharp
public static bool operator !=(CharacterControllerSettings? left, CharacterControllerSettings? right)
public static bool operator ==(CharacterControllerSettings? left, CharacterControllerSettings? right)
```
