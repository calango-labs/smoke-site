---
title: "DecalSpawnInfo"
description: "Immutable descriptor for spawning a surface-aligned world decal."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/DecalPool.cs)

Immutable descriptor for spawning a surface-aligned world decal.

```csharp
public readonly struct DecalSpawnInfo : IEquatable<DecalSpawnInfo>
```

[`DecalSpawnInfo.Tangent`](/reference/smoke-graphics-abstractions/decalspawninfo/), when non-zero, points the decal's +X along that direction projected onto the surface (a spatter stretched along the path of the spray); [`DecalSpawnInfo.RollRadians`](/reference/smoke-graphics-abstractions/decalspawninfo/) then rotates from there. [`DecalSpawnInfo.GrowSeconds`](/reference/smoke-graphics-abstractions/decalspawninfo/) above zero grows the decal from [`DecalSpawnInfo.GrowStartFraction`](/reference/smoke-graphics-abstractions/decalspawninfo/) of its size to full size with an ease-out (a pool spreading).

## Constructors

### DecalSpawnInfo(Vector3, Vector3, Vector2, Vector3, float, float, float, float, Vector3, float, float)

```csharp
public DecalSpawnInfo(Vector3 Position, Vector3 Normal, Vector2 Size, Vector3 Tint, float Opacity = 0.88, float RollRadians = 0, float LifetimeSeconds = 45, float FadeOutSeconds = 5, Vector3 Tangent = default, float GrowSeconds = 0, float GrowStartFraction = 0.1)
```

Immutable descriptor for spawning a surface-aligned world decal.

[`DecalSpawnInfo.Tangent`](/reference/smoke-graphics-abstractions/decalspawninfo/), when non-zero, points the decal's +X along that direction projected onto the surface (a spatter stretched along the path of the spray); [`DecalSpawnInfo.RollRadians`](/reference/smoke-graphics-abstractions/decalspawninfo/) then rotates from there. [`DecalSpawnInfo.GrowSeconds`](/reference/smoke-graphics-abstractions/decalspawninfo/) above zero grows the decal from [`DecalSpawnInfo.GrowStartFraction`](/reference/smoke-graphics-abstractions/decalspawninfo/) of its size to full size with an ease-out (a pool spreading).

## Properties

```csharp
public Vector3 Position { get; init; }
public Vector3 Normal { get; init; }
public Vector2 Size { get; init; }
public Vector3 Tint { get; init; }
public float Opacity { get; init; }
public float RollRadians { get; init; }
public float LifetimeSeconds { get; init; }
public float FadeOutSeconds { get; init; }
public Vector3 Tangent { get; init; }
public float GrowSeconds { get; init; }
public float GrowStartFraction { get; init; }
```

## Operators

```csharp
public static bool operator !=(DecalSpawnInfo left, DecalSpawnInfo right)
public static bool operator ==(DecalSpawnInfo left, DecalSpawnInfo right)
```
