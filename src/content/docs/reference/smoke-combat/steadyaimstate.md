---
title: "SteadyAimState"
description: "Aim sway, recoil, and reticle bloom multipliers produced by SteadyAimController."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Combat/SteadyAimController.cs)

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
