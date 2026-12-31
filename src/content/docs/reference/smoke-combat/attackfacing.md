---
title: "AttackFacing"
description: "Queues an action until its facing aligns or its waiting period expires."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/AttackFacing.cs)

Queues an action until its facing aligns or its waiting period expires.

```csharp
public struct AttackFacing
```

## Properties

### StanceSeconds

```csharp
public readonly float StanceSeconds { get; }
```

Seconds of combat stance left.

### FacesAim

```csharp
public readonly bool FacesAim { get; }
```

Whether the body faces the aim this step: aiming, in combat stance, or pivoting for an attack.

### IsAttackPending

```csharp
public readonly bool IsAttackPending { get; }
```

Whether an attack is waiting for the body to face the aim.

## Methods

### Clear()

```csharp
public void Clear()
```

Drops the stance and any pending attack, for example when the player enters a vehicle or a menu.

### Step(float, float, bool, bool, bool, float, float, float, float, float, out bool)

```csharp
public float Step(float heading, float aimYaw, bool aimHeld, bool sprintHeld, bool attackRequested, float stanceSeconds, float deltaSeconds, float turnSpeed, float tolerance, float maxDelay, out bool attackNow)
```

Advances one simulation step.

- `heading`: The player's current heading (radians).
- `aimYaw`: The camera or aim yaw the attack is directed at.
- `aimHeld`: Whether the aim input is held with a weapon that aims.
- `sprintHeld`: Whether the sprint input is held; it ends the stance unless an attack is pending.
- `attackRequested`: Whether an attack was requested this step.
- `stanceSeconds`: Length of the stance after the action.
- `deltaSeconds`: Step length.
- `turnSpeed`: Maximum turn speed in radians per second.
- `tolerance`: Allowed angular difference in radians.
- `maxDelay`: Maximum time the pending action can wait.
- `attackNow`: Set when the pending attack should fire this step.
- Returns: The new heading while [`AttackFacing.FacesAim`](/reference/smoke-combat/attackfacing/); otherwise `heading` unchanged.
