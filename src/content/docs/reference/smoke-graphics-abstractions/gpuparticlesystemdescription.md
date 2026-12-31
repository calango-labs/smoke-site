---
title: "GpuParticleSystemDescription"
description: "Configuration for the optional compute-backed GPU particle simulation pass."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/GpuParticles.cs)

Configuration for the optional compute-backed GPU particle simulation pass. Allocated on the GPU only when enabled on a renderer.

```csharp
public sealed record GpuParticleSystemDescription : IEquatable<GpuParticleSystemDescription>
```

## Constructors

```csharp
public GpuParticleSystemDescription()
```

## Fields

```csharp
public const int MaxSupportedParticles = 1048576
```

## Properties

### MaxParticles

```csharp
public int MaxParticles { get; init; }
```

Maximum number of live particles allocated in the GPU simulation buffer.

### Origin

```csharp
public Vector3 Origin { get; init; }
```

World-space emitter origin in metres.

### BaseDirection

```csharp
public Vector3 BaseDirection { get; init; }
```

Primary emission direction (normalized during simulation).

### SpreadRadians

```csharp
public float SpreadRadians { get; init; }
```

Half-angle emission cone in radians (0..pi).

### SpawnRadius

```csharp
public float SpawnRadius { get; init; }
```

World-space emission sphere radius in metres.

### EmitRatePerSecond

```csharp
public float EmitRatePerSecond { get; init; }
```

Continuous ambient emission rate in particles per second (0 for burst-only systems).

### SoftParticleDistance

```csharp
public float SoftParticleDistance { get; init; }
```

World-space depth-fade distance in metres for soft particle blending against opaque geometry.

### Flipbook

```csharp
public ParticleFlipbookConfig Flipbook { get; init; }
```

Optional flipbook atlas animation evaluated per particle in the GPU particle shader.

### Additive

```csharp
public bool Additive { get; init; }
```

When true, uses additive blending (SrcAlpha + One); otherwise uses standard alpha blending.

### Seed

```csharp
public uint Seed { get; init; }
```

Deterministic RNG seed for GPU particle spawning.

Signatures without a description:

```csharp
public float MinSpeed { get; init; }
public float MaxSpeed { get; init; }
public float MinLifetimeSeconds { get; init; }
public float MaxLifetimeSeconds { get; init; }
public Vector3 Gravity { get; init; }
public float Drag { get; init; }
public float StartScale { get; init; }
public float EndScale { get; init; }
public Vector3 StartColor { get; init; }
public Vector3 EndColor { get; init; }
public float StartOpacity { get; init; }
public float EndOpacity { get; init; }
public static GpuParticleSystemDescription AmbientEmbers { get; }
public static GpuParticleSystemDescription DustMotes { get; }
```

## Methods

### Validate()

```csharp
public void Validate()
```

Validates all configuration parameters before allocating GPU resources.

## Operators

```csharp
public static bool operator !=(GpuParticleSystemDescription? left, GpuParticleSystemDescription? right)
public static bool operator ==(GpuParticleSystemDescription? left, GpuParticleSystemDescription? right)
```

## Related types

[`ParticleFlipbookConfig`](/reference/smoke-graphics-abstractions/particleflipbookconfig/)
