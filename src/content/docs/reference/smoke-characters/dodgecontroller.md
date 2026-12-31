---
title: "DodgeController"
description: "Allocation-free directional dodge controller with invulnerability frames, ease-out burst speed, encumbrance scaling, and recovery cooldown."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/DodgeController.cs)

Allocation-free directional dodge controller with invulnerability frames, ease-out burst speed, encumbrance scaling, and recovery cooldown.

```csharp
public struct DodgeController
```

## Fields

```csharp
public const float BaseDodgeSpeedMetersPerSecond = 8.4
```

## Properties

```csharp
public readonly bool IsActive { get; }
public readonly bool IsInvulnerable { get; }
public readonly float CooldownRemaining { get; }
public readonly float ElapsedSeconds { get; }
public readonly float DurationSeconds { get; }
public readonly float InvulnerabilitySeconds { get; }
public readonly float Progress { get; }
public readonly Vector2 Direction { get; }
```

## Methods

### TryBegin(Vector2, float, float, float, float, float, float)

```csharp
public bool TryBegin(Vector2 direction, float speedScale = 1, float durationSeconds = 0.36, float invulnerabilitySeconds = 0.24, float cooldownSeconds = 0.45, float baseSpeed = 8.4, float falloffExponent = 2)
```

Starts a directional dodge if ready and `direction` is non-zero.

### Step(float, out Vector2)

```csharp
public bool Step(float deltaSeconds, out Vector2 velocity)
```

Advances the dodge cooldown and active burst velocity.

### Cancel()

```csharp
public void Cancel()
```

Cancels an active dodge immediately.
