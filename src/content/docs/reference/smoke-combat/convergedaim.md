---
title: "ConvergedAim"
description: "The point under the crosshair and the direction from the muzzle that reaches it."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/ThirdPersonAim.cs)

The point under the crosshair and the direction from the muzzle that reaches it.

```csharp
public readonly struct ConvergedAim : IEquatable<ConvergedAim>
```

## Constructors

### ConvergedAim(Vector3, Vector3, bool)

```csharp
public ConvergedAim(Vector3 AimPoint, Vector3 Direction, bool AimHit)
```

The point under the crosshair and the direction from the muzzle that reaches it.

- `AimPoint`: First surface on the crosshair ray, or the far end of the weapon range.
- `Direction`: Unit direction from the muzzle toward `AimPoint`.
- `AimHit`: True when the crosshair ray hit a surface within range.

## Properties

### AimPoint

```csharp
public Vector3 AimPoint { get; init; }
```

First surface on the crosshair ray, or the far end of the weapon range.

### Direction

```csharp
public Vector3 Direction { get; init; }
```

Unit direction from the muzzle toward `AimPoint`.

### AimHit

```csharp
public bool AimHit { get; init; }
```

True when the crosshair ray hit a surface within range.

## Operators

```csharp
public static bool operator !=(ConvergedAim left, ConvergedAim right)
public static bool operator ==(ConvergedAim left, ConvergedAim right)
```
