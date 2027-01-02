---
title: "DriveControls<TGame>"
description: "Turns the intention to drive into the input of one game."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](/source/src/Smoke.Testing/ScriptedPlayerControls.cs)

Turns the intention to drive into the input of one game.

```csharp
public sealed record DriveControls<TGame> : PlayerControls<TGame>, IEquatable<PlayerControls<TGame>>, IEquatable<DriveControls<TGame>> where TGame : Game
```

## Constructors

```csharp
public DriveControls()
```

## Properties

### Apply

```csharp
public required Action<GameTestSession<TGame>, DriveIntent> Apply { get; init; }
```

Presses, releases and points whatever the game uses to drive. Called once per step.

### Length

```csharp
public required float Length { get; init; }
```

Length of the vehicle.

### Width

```csharp
public required float Width { get; init; }
```

Width of the vehicle.

### MinTurningRadius

```csharp
public required float MinTurningRadius { get; init; }
```

Radius of the tightest turn at low speed.

### Clearance

```csharp
public float Clearance { get; init; }
```

Space kept to obstacles on each side. Where it does not fit, the player accepts a third of it.

### MaxSpeed

```csharp
public float MaxSpeed { get; init; }
```

Highest speed in metres per second.

### MaxReverseSpeed

```csharp
public float MaxReverseSpeed { get; init; }
```

Highest speed in reverse. Zero forbids reversing.

### Deceleration

```csharp
public float Deceleration { get; init; }
```

Braking the player counts on, in metres per second squared.

### LateralAcceleration

```csharp
public float LateralAcceleration { get; init; }
```

Sideways acceleration accepted in turns, in metres per second squared.

Signatures without a description:

```csharp
protected override Type EqualityContract { get; }
```

## Operators

```csharp
public static bool operator !=(DriveControls<TGame>? left, DriveControls<TGame>? right)
public static bool operator ==(DriveControls<TGame>? left, DriveControls<TGame>? right)
```

## Related types

[`DriveIntent`](/reference/smoke-testing/driveintent/)
