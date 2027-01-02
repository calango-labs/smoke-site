---
title: "DriveIntent"
description: "What the scripted player wants while driving."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](/source/src/Smoke.Testing/ScriptedPlayerControls.cs)

What the scripted player wants while driving. The default value means to release every control.

```csharp
public readonly struct DriveIntent : IEquatable<DriveIntent>
```

## Constructors

### DriveIntent(float, float, float)

```csharp
public DriveIntent(float Steer, float Throttle, float TargetSpeed)
```

What the scripted player wants while driving. The default value means to release every control.

- `Steer`: Share of the tightest turn, from -1 (left) to 1 (right), also in reverse.
- `Throttle`: From -1 to 1 along the vehicle's forward axis. Negative brakes, then reverses.
- `TargetSpeed`: Wanted speed in metres per second, negative in reverse. Keys without analogue travel can compare it with the speed.

## Properties

### Steer

```csharp
public float Steer { get; init; }
```

Share of the tightest turn, from -1 (left) to 1 (right), also in reverse.

### Throttle

```csharp
public float Throttle { get; init; }
```

From -1 to 1 along the vehicle's forward axis. Negative brakes, then reverses.

### TargetSpeed

```csharp
public float TargetSpeed { get; init; }
```

Wanted speed in metres per second, negative in reverse. Keys without analogue travel can compare it with the speed.

## Operators

```csharp
public static bool operator !=(DriveIntent left, DriveIntent right)
public static bool operator ==(DriveIntent left, DriveIntent right)
```
