---
title: "OrbitalFlockVolume"
description: "Persistent state of one active orbital flock volume."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/OrbitalFlockSimulator.cs)

Persistent state of one active orbital flock volume.

```csharp
public struct OrbitalFlockVolume
```

## Fields

```csharp
public uint AnchorKey
public Vector3 AnchorPosition
public Vector3 CurrentCenter
public float CurrentAltitudeMeters
public float CurrentRadiusMeters
public float PhaseProgress01
public float OrbitAngleRadians
public float Intensity01
public float VisibilityAlpha01
public float NextCallCountdownSeconds
public byte BirdCount
public byte SourceKind
public OrbitalFlockPhase Phase
public bool Active
public uint Seed
```

## Related types

[`OrbitalFlockPhase`](/reference/smoke-world/orbitalflockphase/)
