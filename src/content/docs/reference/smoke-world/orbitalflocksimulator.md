---
title: "OrbitalFlockSimulator"
description: "Allocation-free, fixed-capacity simulator for high-altitude orbital bird flocks that gather over active world anchors, circle steadily with smooth altitude/bank motion, and disperse gradually when anchors clear."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/OrbitalFlockSimulator.cs)

Allocation-free, fixed-capacity simulator for high-altitude orbital bird flocks that gather over active world anchors, circle steadily with smooth altitude/bank motion, and disperse gradually when anchors clear.

```csharp
public sealed class OrbitalFlockSimulator
```

## Constructors

```csharp
public OrbitalFlockSimulator(in OrbitalFlockConfig? config = null)
```

## Fields

```csharp
public const int MaxFlocks = 12
public const int MaxBirdsPerFlock = 8
public const int MaxTotalBirds = 96
```

## Properties

```csharp
public OrbitalFlockConfig Config { get; }
public ReadOnlySpan<OrbitalFlockVolume> Volumes { get; }
public int ActiveFlockCount { get; }
public int ActiveBirdCount { get; }
```

## Methods

### Step(ReadOnlySpan&lt;OrbitalFlockAnchor>, float, uint)

```csharp
public int Step(ReadOnlySpan<OrbitalFlockAnchor> activeAnchors, float deltaTimeSeconds, uint simTick)
```

Synchronizes active orbital flocks against `activeAnchors` and advances flight phases and orbit angles with zero heap allocations. Returns the number of active flocks.

### CopyBirdPoses(Vector3, float, Span&lt;OrbitalBirdPose>)

```csharp
public int CopyBirdPoses(Vector3 viewerPosition, float maxHorizontalDistanceMeters, Span<OrbitalBirdPose> destination)
```

Evaluates soaring bird poses for all active flocks within `maxHorizontalDistanceMeters` of `viewerPosition` into `destination` with zero heap allocations.

### TryPollCall(Vector3, float, out Vector3, out float)

```csharp
public bool TryPollCall(Vector3 listenerPosition, float maxHorizontalDistanceMeters, out Vector3 callPosition, out float intensity01)
```

Polls the nearest active circling/ascending flock within `maxHorizontalDistanceMeters` of `listenerPosition` whose call timer has elapsed, resetting its cooldown.

Signatures without a description:

```csharp
public void Clear()
```

## Related types

[`OrbitalBirdPose`](/reference/smoke-world/orbitalbirdpose/), [`OrbitalFlockAnchor`](/reference/smoke-world/orbitalflockanchor/), [`OrbitalFlockConfig`](/reference/smoke-world/orbitalflockconfig/), [`OrbitalFlockVolume`](/reference/smoke-world/orbitalflockvolume/)
