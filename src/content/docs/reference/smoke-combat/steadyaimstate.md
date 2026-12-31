---
title: "SteadyAimState"
description: "Aim sway, recoil, and reticle bloom multipliers produced by SteadyAimController."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/SteadyAimController.cs)

Aim sway, recoil, and reticle bloom multipliers produced by [`SteadyAimController`](/reference/smoke-combat/steadyaimcontroller/).

```csharp
public readonly struct SteadyAimState : IEquatable<SteadyAimState>
```

## Constructors

### SteadyAimState(bool, float, float, float)

```csharp
public SteadyAimState(bool IsSteady, float SwayMultiplier, float RecoilMultiplier, float BloomMultiplier)
```

Aim sway, recoil, and reticle bloom multipliers produced by [`SteadyAimController`](/reference/smoke-combat/steadyaimcontroller/).

## Properties

```csharp
public bool IsSteady { get; init; }
public float SwayMultiplier { get; init; }
public float RecoilMultiplier { get; init; }
public float BloomMultiplier { get; init; }
```

## Operators

```csharp
public static bool operator !=(SteadyAimState left, SteadyAimState right)
public static bool operator ==(SteadyAimState left, SteadyAimState right)
```
