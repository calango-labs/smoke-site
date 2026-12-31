---
title: "TwoWheelLean"
description: "Drawn lean of a two-wheeler whose physics chassis stays upright: the bank that balances the turn it is making (tan φ = v·ω / g), followed by a critically damped spring so it rolls into and out of corners, or the tilt onto its side stand while parked."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/TwoWheelLean.cs)

Drawn lean of a two-wheeler whose physics chassis stays upright: the bank that balances the turn it is making (tan φ = v·ω / g), followed by a critically damped spring so it rolls into and out of corners, or the tilt onto its side stand while parked. Positive angles lower the right side (a rotation about the forward axis, -Z).

```csharp
public struct TwoWheelLean
```

## Properties

### Angle

```csharp
public readonly float Angle { get; }
```

Current drawn lean in radians; positive leans right.

## Methods

### BalanceAngle(float, float, float, float)

```csharp
public static float BalanceAngle(float forwardSpeed, float yawRate, float gravity, float maxLeanRadians)
```

Bank angle that balances a turn at `forwardSpeed` (m/s along the nose) and `yawRate` (rad/s about +Y, positive turning left), limited to ±`maxLeanRadians`.

### Step(float, float, float)

```csharp
public void Step(float targetRadians, float smoothSeconds, float deltaSeconds)
```

Moves [`TwoWheelLean.Angle`](/reference/smoke-characters/twowheellean/) toward `targetRadians` over about `smoothSeconds`.

### Snap(float)

```csharp
public void Snap(float angleRadians)
```

Sets the lean at once (spawn, load), with no roll rate.

### Apply(Vector3, Quaternion, float, float)

```csharp
public static (Vector3 Position, Quaternion Orientation) Apply(Vector3 position, Quaternion orientation, float leanRadians, float groundLocalY)
```

The chassis pose drawn with `leanRadians` applied about the line where the tyres meet the ground (`groundLocalY` below the chassis origin, in its frame), so the wheels stay planted.
