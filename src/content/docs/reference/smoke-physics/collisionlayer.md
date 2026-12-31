---
title: "CollisionLayer"
description: "Bitmask layers used for physics contact filtering and spatial queries (raycasts, overlaps)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/CollisionFilter.cs)

Bitmask layers used for physics contact filtering and spatial queries (raycasts, overlaps).

```csharp
[Flags]
public enum CollisionLayer : uint
```

## Values

- `None = 0`
- `WorldStatic = 1`
- `WorldDynamic = 2`
- `Character = 4`
- `Projectile = 8`
- `Trigger = 16`
- `Ragdoll = 32`
- `Deformable = 64`
- `DeformableRope = 128`
- `Debris = 256`
- `All = 4294967295`
