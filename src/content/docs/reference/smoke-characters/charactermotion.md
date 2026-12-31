---
title: "CharacterMotion"
description: "Portable observations from simulation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/CharacterBehaviorHost.cs)

Portable observations from simulation. The caller retains ownership of world and inventory mutations.

```csharp
public readonly struct CharacterMotion : IEquatable<CharacterMotion>
```

## Constructors

### CharacterMotion(float, float, bool, bool, bool, bool)

```csharp
public CharacterMotion(float Speed, float GaitPhase, bool Alerted, bool Aiming = false, bool Crouched = false, bool Driving = false)
```

Portable observations from simulation. The caller retains ownership of world and inventory mutations.

## Properties

```csharp
public float Speed { get; init; }
public float GaitPhase { get; init; }
public bool Alerted { get; init; }
public bool Aiming { get; init; }
public bool Crouched { get; init; }
public bool Driving { get; init; }
```

## Operators

```csharp
public static bool operator !=(CharacterMotion left, CharacterMotion right)
public static bool operator ==(CharacterMotion left, CharacterMotion right)
```
