---
title: "ShallowWaterDrag"
description: "Movement speed and acoustic modifiers imposed by wading through shallow water."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/TerrainTraversalRules.cs)

Movement speed and acoustic modifiers imposed by wading through shallow water.

```csharp
public readonly struct ShallowWaterDrag : IEquatable<ShallowWaterDrag>
```

## Constructors

### ShallowWaterDrag(float, float, bool)

```csharp
public ShallowWaterDrag(float SpeedMultiplier, float NoiseMultiplier, bool Splashes)
```

Movement speed and acoustic modifiers imposed by wading through shallow water.

## Properties

```csharp
public float SpeedMultiplier { get; init; }
public float NoiseMultiplier { get; init; }
public bool Splashes { get; init; }
```

## Operators

```csharp
public static bool operator !=(ShallowWaterDrag left, ShallowWaterDrag right)
public static bool operator ==(ShallowWaterDrag left, ShallowWaterDrag right)
```
