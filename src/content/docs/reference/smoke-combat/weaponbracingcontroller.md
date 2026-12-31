---
title: "WeaponBracingController"
description: "Allocation-free state tracker that applies recoil, breath sway, bloom, and extended-aim fatigue attenuation when a firearm is braced against rigid horizontal cover."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/WeaponBracingController.cs)

Allocation-free state tracker that applies recoil, breath sway, bloom, and extended-aim fatigue attenuation when a firearm is braced against rigid horizontal cover.

```csharp
public struct WeaponBracingController
```

## Fields

```csharp
public const float BracedVerticalRecoilMultiplier = 0.35
public const float BracedHorizontalRecoilMultiplier = 0.55
public const float BracedBreathSwayMultiplier = 0.08
public const float BracedBloomMultiplier = 0.45
public const float FatigueAttenuationRampSeconds = 3
public const float FatigueAttenuationDecayPerSecond = 1.2
```

## Properties

```csharp
public readonly bool IsBraced { get; }
public readonly float BracedDurationSeconds { get; }
public readonly float FatigueAttenuation { get; }
public readonly SupportSurfaceContact LastContact { get; }
```

## Methods

```csharp
public WeaponBraceState Step(bool canBrace, in SupportSurfaceContact contact, float deltaSeconds)
public void Reset()
```

## Related types

[`SupportSurfaceContact`](/reference/smoke-combat/supportsurfacecontact/), [`WeaponBraceState`](/reference/smoke-combat/weaponbracestate/)
