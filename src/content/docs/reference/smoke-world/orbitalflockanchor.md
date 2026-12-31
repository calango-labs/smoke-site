---
title: "OrbitalFlockAnchor"
description: "Desired world anchor feeding OrbitalFlockSimulator.Step."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/OrbitalFlockSimulator.cs)

Desired world anchor feeding [`OrbitalFlockSimulator.Step`](/reference/smoke-world/orbitalflocksimulator/).

```csharp
public readonly struct OrbitalFlockAnchor : IEquatable<OrbitalFlockAnchor>
```

## Constructors

### OrbitalFlockAnchor(uint, Vector3, float, byte, int)

```csharp
public OrbitalFlockAnchor(uint AnchorKey, Vector3 Position, float Intensity01, byte SourceKind, int DesiredBirdCount = 0)
```

Desired world anchor feeding [`OrbitalFlockSimulator.Step`](/reference/smoke-world/orbitalflocksimulator/).

## Properties

```csharp
public uint AnchorKey { get; init; }
public Vector3 Position { get; init; }
public float Intensity01 { get; init; }
public byte SourceKind { get; init; }
public int DesiredBirdCount { get; init; }
```

## Operators

```csharp
public static bool operator !=(OrbitalFlockAnchor left, OrbitalFlockAnchor right)
public static bool operator ==(OrbitalFlockAnchor left, OrbitalFlockAnchor right)
```
