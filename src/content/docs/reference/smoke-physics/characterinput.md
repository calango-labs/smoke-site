---
title: "CharacterInput"
description: "A character's movement request for one fixed step."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/CharacterState.cs)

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
- `Jump`: Requests a jump. It applies only when the character starts the step grounded.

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

Requests a jump. It applies only when the character starts the step grounded.

## Operators

```csharp
public static bool operator !=(CharacterInput left, CharacterInput right)
public static bool operator ==(CharacterInput left, CharacterInput right)
```
