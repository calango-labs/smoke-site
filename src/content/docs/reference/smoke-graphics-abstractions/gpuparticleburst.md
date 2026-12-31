---
title: "GpuParticleBurst"
description: "An immediate burst emitted into an active GPU particle simulation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/GpuParticles.cs)

An immediate burst emitted into an active GPU particle simulation.

```csharp
public readonly struct GpuParticleBurst : IEquatable<GpuParticleBurst>
```

## Constructors

### GpuParticleBurst(Vector3, int, float, float)

```csharp
public GpuParticleBurst(Vector3 Origin, int Count, float SpeedScale = 1, float ScaleMultiplier = 1)
```

An immediate burst emitted into an active GPU particle simulation.

## Properties

```csharp
public Vector3 Origin { get; init; }
public int Count { get; init; }
public float SpeedScale { get; init; }
public float ScaleMultiplier { get; init; }
```

## Operators

```csharp
public static bool operator !=(GpuParticleBurst left, GpuParticleBurst right)
public static bool operator ==(GpuParticleBurst left, GpuParticleBurst right)
```
