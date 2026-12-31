---
title: "DeformableGrid"
description: "A deformable sheet or rope built from distance constraints and spherical contact proxies."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/DeformableGrid.cs)

A deformable sheet or rope built from distance constraints and spherical contact proxies.

```csharp
public sealed class DeformableGrid : IDisposable
```

## Constructors

### DeformableGrid(PhysicsWorld, ReadOnlySpan&lt;Vector3>, int, float, bool)

```csharp
public DeformableGrid(PhysicsWorld world, ReadOnlySpan<Vector3> positions, int columns, float particleRadius, bool pinRopeEnd = true)
```

- `world`: Owning physics world.
- `positions`: Rest positions in row-major order, starting at the pinned edge.
- `columns`: Number of particles per row. A single row models a rope.
- `particleRadius`: Radius of each collision proxy.
- `pinRopeEnd`: Whether a rope's last particle is also pinned. A free end yields to characters.

## Methods

```csharp
public void CopyPositions(Span<Vector3> destination)
public void Dispose()
```

## Related types

[`PhysicsWorld`](/reference/smoke-physics/physicsworld/)
