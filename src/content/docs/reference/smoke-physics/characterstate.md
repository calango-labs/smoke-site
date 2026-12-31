---
title: "CharacterState"
description: "A character's resolved state after a step."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/CharacterState.cs)

A character's resolved state after a step.

```csharp
public readonly struct CharacterState : IEquatable<CharacterState>
```

## Constructors

### CharacterState(Vector3, Vector3, bool, Vector3)

```csharp
public CharacterState(Vector3 Position, Vector3 Velocity, bool IsGrounded, Vector3 GroundNormal)
```

A character's resolved state after a step.

- `Position`: The world-space bottom of the capsule (the feet).
- `Velocity`: The displacement this step divided by its duration.
- `IsGrounded`: Whether a walkable surface supports the character.
- `GroundNormal`: The supporting surface's unit normal, or +Y while airborne.

## Properties

### Position

```csharp
public Vector3 Position { get; init; }
```

The world-space bottom of the capsule (the feet).

### Velocity

```csharp
public Vector3 Velocity { get; init; }
```

The displacement this step divided by its duration.

### IsGrounded

```csharp
public bool IsGrounded { get; init; }
```

Whether a walkable surface supports the character.

### GroundNormal

```csharp
public Vector3 GroundNormal { get; init; }
```

The supporting surface's unit normal, or +Y while airborne.

## Operators

```csharp
public static bool operator !=(CharacterState left, CharacterState right)
public static bool operator ==(CharacterState left, CharacterState right)
```
