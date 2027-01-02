---
title: "ClothSettings"
description: "How a ClothSimulation behaves."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/ClothSimulation.cs)

How a [`ClothSimulation`](/reference/smoke-physics/clothsimulation/) behaves.

```csharp
public sealed record ClothSettings : IEquatable<ClothSettings>
```

## Constructors

```csharp
public ClothSettings()
```

## Properties

### Density

```csharp
public float Density { get; init; }
```

Kilograms per square meter. Lighter cloth follows the wind more.

### Softness

```csharp
public float Softness { get; init; }
```

How easily the cloth folds, from 0, which resists like thick leather, to 1, which folds freely like silk.

### Damping

```csharp
public float Damping { get; init; }
```

The share of its speed that the cloth loses each second, from 0 to 1, besides the resistance of the air.

### AirDrag

```csharp
public float AirDrag { get; init; }
```

How strongly the air pushes the cloth. Zero ignores the wind and the resistance of still air.

### Thickness

```csharp
public float Thickness { get; init; }
```

The distance in meters kept from the capsules, so that the cloth between two particles does not cut into them.

### Friction

```csharp
public float Friction { get; init; }
```

The share of the sliding speed lost when touching a capsule, from 0 to 1.

### Gravity

```csharp
public Vector3 Gravity { get; init; }
```

The acceleration of gravity in meters per second squared.

### Substeps

```csharp
public int Substeps { get; init; }
```

The parts each step is divided into. More parts make the cloth stretch less and cost proportionally more.

## Operators

```csharp
public static bool operator !=(ClothSettings? left, ClothSettings? right)
public static bool operator ==(ClothSettings? left, ClothSettings? right)
```
