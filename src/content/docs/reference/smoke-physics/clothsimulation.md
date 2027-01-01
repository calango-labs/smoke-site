---
title: "ClothSimulation"
description: "A rectangular piece of cloth, such as a cape, a flag or a curtain, moved by gravity, wind and the particles that the game pins."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/ClothSimulation.cs)

A rectangular piece of cloth, such as a cape, a flag or a curtain, moved by gravity, wind and the particles that the game pins.

```csharp
public sealed class ClothSimulation
```

It needs no [`PhysicsWorld`](/reference/smoke-physics/physicsworld/) and does not push bodies. Use [`DeformableGrid`](/reference/smoke-physics/deformablegrid/) for a fixed canvas or rope that touches the bodies of a world. The cloth does not collide with itself, so very light cloth that is shaken violently can stay twisted until [`ClothSimulation.Restart`](/reference/smoke-physics/clothsimulation/). Steps do not allocate, and the same calls give the same result.

## Constructors

### ClothSimulation(int, int, Vector3, Vector3, Vector3, ClothSettings?)

```csharp
public ClothSimulation(int columns, int rows, Vector3 origin, Vector3 width, Vector3 length, ClothSettings? settings = null)
```

Creates a flat piece of cloth at rest, with no particle pinned.

- `columns`: The particles along the width, at least 2.
- `rows`: The particles along the length, at least 2.
- `origin`: The world-space position of the particle in column 0 and row 0.
- `width`: The edge from the first to the last column.
- `length`: The edge from the first to the last row.
- `settings`: The behavior. Default settings when omitted.

## Properties

### Width

```csharp
public float Width { get; }
```

The distance from the first to the last column at rest, in meters.

### Length

```csharp
public float Length { get; }
```

The distance from the first to the last row at rest, in meters.

### Positions

```csharp
public ReadOnlySpan<Vector3> Positions { get; }
```

The world-space position of each particle, row by row.

Signatures without a description:

```csharp
public int Columns { get; }
public int Rows { get; }
```

## Methods

### Pin(int, int, Vector3)

```csharp
public void Pin(int column, int row, Vector3 position)
```

Holds a particle at a place, which it reaches at the end of the next [`ClothSimulation.Step`](/reference/smoke-physics/clothsimulation/). Call it again before every step to carry the cloth, for example with the shoulders of a character.

### Unpin(int, int)

```csharp
public void Unpin(int column, int row)
```

Lets a pinned particle move freely from the next step on.

### Restart(Vector3, Vector3, Vector3)

```csharp
public void Restart(Vector3 origin, Vector3 widthDirection, Vector3 lengthDirection)
```

Puts the cloth flat and at rest in a new place, for a respawn or teleport. Pinned particles stay pinned there.

- `origin`: The world-space position of the particle in column 0 and row 0.
- `widthDirection`: The direction from the first to the last column.
- `lengthDirection`: The direction from the first to the last row.

### Step(float, Vector3, ReadOnlySpan&lt;ClothCapsule>)

```csharp
public void Step(float deltaTime, Vector3 wind = default, ReadOnlySpan<ClothCapsule> capsules = default)
```

Advances the cloth by one step.

- `deltaTime`: The step in seconds. Zero changes nothing.
- `wind`: The velocity of the air in meters per second.
- `capsules`: The shapes to stay out of, where they are at the end of the step.

## Related types

[`ClothCapsule`](/reference/smoke-physics/clothcapsule/), [`ClothSettings`](/reference/smoke-physics/clothsettings/)
