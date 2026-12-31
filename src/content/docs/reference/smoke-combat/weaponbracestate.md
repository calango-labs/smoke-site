---
title: "WeaponBraceState"
description: "Recoil, sway, bloom, and muscular fatigue attenuation multipliers produced by WeaponBracingController."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/WeaponBracingController.cs)

Recoil, sway, bloom, and muscular fatigue attenuation multipliers produced by [`WeaponBracingController`](/reference/smoke-combat/weaponbracingcontroller/).

```csharp
public readonly struct WeaponBraceState : IEquatable<WeaponBraceState>
```

## Constructors

### WeaponBraceState(bool, float, float, float, float, float, SupportSurfaceContact)

```csharp
public WeaponBraceState(bool IsBraced, float VerticalRecoilMultiplier, float HorizontalRecoilMultiplier, float BreathSwayMultiplier, float FatigueAttenuation, float BloomMultiplier, SupportSurfaceContact Contact)
```

Recoil, sway, bloom, and muscular fatigue attenuation multipliers produced by [`WeaponBracingController`](/reference/smoke-combat/weaponbracingcontroller/).

## Properties

```csharp
public bool IsBraced { get; init; }
public float VerticalRecoilMultiplier { get; init; }
public float HorizontalRecoilMultiplier { get; init; }
public float BreathSwayMultiplier { get; init; }
public float FatigueAttenuation { get; init; }
public float BloomMultiplier { get; init; }
public SupportSurfaceContact Contact { get; init; }
public static WeaponBraceState Unbraced { get; }
```

## Operators

```csharp
public static bool operator !=(WeaponBraceState left, WeaponBraceState right)
public static bool operator ==(WeaponBraceState left, WeaponBraceState right)
```

## Related types

[`SupportSurfaceContact`](/reference/smoke-combat/supportsurfacecontact/)
