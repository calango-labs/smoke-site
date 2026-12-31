---
title: "ParticleEmitterConfig"
description: "Emission and simulation parameters for a zero-allocation ParticleSystem."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ParticleSystem.cs)

Emission and simulation parameters for a zero-allocation [`ParticleSystem`](/reference/smoke-graphics-abstractions/particlesystem/).

```csharp
public readonly struct ParticleEmitterConfig : IEquatable<ParticleEmitterConfig>
```

## Constructors

```csharp
public ParticleEmitterConfig()
```

## Properties

### Flipbook

```csharp
public ParticleFlipbookConfig Flipbook { get; init; }
```

Optional flipbook texture atlas animation configuration for emitted particles.

### SoftParticleDistance

```csharp
public float SoftParticleDistance { get; init; }
```

Recommended world-space depth-fade distance in metres for soft particle materials created for this emitter. Zero disables depth-buffer softening.

Signatures without a description:

```csharp
public float MinLifetimeSeconds { get; init; }
public float MaxLifetimeSeconds { get; init; }
public float MinSpeed { get; init; }
public float MaxSpeed { get; init; }
public float SpreadRadians { get; init; }
public float SpawnRadius { get; init; }
public Vector3 BaseDirection { get; init; }
public Vector3 Gravity { get; init; }
public float Drag { get; init; }
public float StartScale { get; init; }
public float EndScale { get; init; }
public Vector3 StartColor { get; init; }
public Vector3 EndColor { get; init; }
public float StartOpacity { get; init; }
public float EndOpacity { get; init; }
public bool FaceCamera { get; init; }
public static ParticleEmitterConfig SmokePlume { get; }
public static ParticleEmitterConfig FireEmbers { get; }
public static ParticleEmitterConfig DriftingMist { get; }
public static ParticleEmitterConfig DustImpact { get; }
```

## Operators

```csharp
public static bool operator !=(ParticleEmitterConfig left, ParticleEmitterConfig right)
public static bool operator ==(ParticleEmitterConfig left, ParticleEmitterConfig right)
```

## Related types

[`ParticleFlipbookConfig`](/reference/smoke-graphics-abstractions/particleflipbookconfig/)
