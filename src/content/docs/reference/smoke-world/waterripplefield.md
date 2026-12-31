---
title: "WaterRippleField"
description: "Waves and foam that bodies leave on the water: a height field solved with the wave equation in a window that follows a point, usually the player."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/WaterRippleField.cs)

Waves and foam that bodies leave on the water: a height field solved with the wave equation in a window that follows a point, usually the player. Moving bodies push water up ahead of them and pull it down behind, so wakes spread, cross and fade on their own. Waves die out at the edge of the window. Presentation only: it does not move bodies.

```csharp
public sealed class WaterRippleField
```

Fixed step, no allocation after construction. A field at rest costs nothing to step.

## Constructors

```csharp
public WaterRippleField()
```

## Fields

### WaveSpeed

```csharp
public const float WaveSpeed = 1.5
```

Speed of the waves in m/s. A body faster than this leaves a V-shaped wake.

## Properties

### IsActive

```csharp
public bool IsActive { get; }
```

False when the water is at rest, so there is nothing to step or draw.

### Origin

```csharp
public Vector2 Origin { get; }
```

World XZ of the low corner of the window.

## Methods

### Follow(Vector2)

```csharp
public void Follow(Vector2 center)
```

Centres the window on a point. Waves keep their place in the world; those that leave the window are lost.

### Stir(Vector2, Vector2, float, float, float)

```csharp
public void Stir(Vector2 position, Vector2 velocity, float radius, float strength, float deltaSeconds)
```

A body of the given radius moving through the surface for one step. Ahead of it the water rises, behind it falls.

- `strength`: Share of the body that meets the surface, 0 to 1.

### StirVehicle(in VehicleState, int, float, float, float)

```csharp
public void StirVehicle(in VehicleState pose, int wheelCount, float level, float wheelRadius, float deltaSeconds)
```

A vehicle wading or floating: each wheel station pushes its corner of the body, so foam trails from both sides.

- `level`: Height of the still water.
- `wheelRadius`: Wheel radius, which sets how deep a wheel must be to push with its full strength.

### Splash(Vector2, float, float)

```csharp
public void Splash(Vector2 position, float radius, float speed)
```

Something hits the surface at the given speed: a hollow with a raised rim, and foam.

### HeightAt(Vector2)

```csharp
public float HeightAt(Vector2 position)
```

Height of the ripples in metres at a world position, 0 outside the window.

### FoamAt(Vector2)

```csharp
public float FoamAt(Vector2 position)
```

Foam cover from 0 to 1 at a world position, 0 outside the window.

### Pack(Span&lt;uint>)

```csharp
public void Pack(Span<uint> cells)
```

Writes the window in the layout the renderer reads, see [`WaterRippleLayout`](/reference/smoke-graphics-abstractions/waterripplelayout/).

Signatures without a description:

```csharp
public void Clear()
public void Step(float deltaSeconds)
```

## Related types

[`VehicleState`](/reference/smoke-physics/vehiclestate/)
