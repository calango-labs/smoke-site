---
title: "PhysicsAllocationTracker"
description: "Managed allocations on the stepping thread during the last completed collision and solve phases."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/PhysicsAllocationTracker.cs)

Managed allocations on the stepping thread during the last completed collision and solve phases.

```csharp
public sealed class PhysicsAllocationTracker
```

## Properties

### CollisionTicks

```csharp
public long CollisionTicks { get; }
```

Elapsed wall time in Stopwatch ticks, including worker synchronization.

Signatures without a description:

```csharp
public long SolveTicks { get; }
public int ActiveBodies { get; }
public int WorkerCount { get; }
public long CollisionBytes { get; }
public long SolveBytes { get; }
public ulong CompletedSteps { get; }
```
