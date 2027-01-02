---
title: "CharacterInput"
description: "A character's movement request for one fixed step."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/CharacterState.cs)

A character's movement request for one fixed step.

```csharp
public readonly struct CharacterInput : IEquatable<CharacterInput>
```

## Constructors

### CharacterInput(Vector2, bool)

```csharp
public CharacterInput(Vector2 HorizontalVelocity, bool Jump = false)
```

A character's movement request for one fixed step.

- `HorizontalVelocity`: Desired velocity in meters per second: X maps to world X and Y to world Z.
- `Jump`: Requests a jump while the button is held. It applies when the character starts the step grounded, so by default a held request jumps again after each landing. [`CharacterControllerSettings.CoyoteTime`](/reference/smoke-physics/charactercontrollersettings/) and [`CharacterControllerSettings.MaxAirJumps`](/reference/smoke-physics/charactercontrollersettings/) allow it in the air and make each jump need a new press.

## Properties

### HorizontalVelocity

```csharp
public Vector2 HorizontalVelocity { get; init; }
```

Desired velocity in meters per second: X maps to world X and Y to world Z.

### Jump

```csharp
public bool Jump { get; init; }
```

Requests a jump while the button is held. It applies when the character starts the step grounded, so by default a held request jumps again after each landing. [`CharacterControllerSettings.CoyoteTime`](/reference/smoke-physics/charactercontrollersettings/) and [`CharacterControllerSettings.MaxAirJumps`](/reference/smoke-physics/charactercontrollersettings/) allow it in the air and make each jump need a new press.

## Operators

```csharp
public static bool operator !=(CharacterInput left, CharacterInput right)
public static bool operator ==(CharacterInput left, CharacterInput right)
```
