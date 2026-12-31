---
title: "OrbitalBirdPose"
description: "Evaluated soaring pose of one member bird emitted by OrbitalFlockSimulator.CopyBirdPoses."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/OrbitalFlockSimulator.cs)

Evaluated soaring pose of one member bird emitted by [`OrbitalFlockSimulator.CopyBirdPoses`](/reference/smoke-world/orbitalflocksimulator/).

```csharp
public readonly struct OrbitalBirdPose : IEquatable<OrbitalBirdPose>
```

## Constructors

### OrbitalBirdPose(Vector3, Vector3, Quaternion, float, float, float, float, byte)

```csharp
public OrbitalBirdPose(Vector3 OffsetFromAnchorGround, Vector3 WorldPosition, Quaternion Orientation, float Scale, float WingPhaseRadians, float BankRadians, float VisibilityAlpha01, byte SourceKind)
```

Evaluated soaring pose of one member bird emitted by [`OrbitalFlockSimulator.CopyBirdPoses`](/reference/smoke-world/orbitalflocksimulator/).

## Properties

```csharp
public Vector3 OffsetFromAnchorGround { get; init; }
public Vector3 WorldPosition { get; init; }
public Quaternion Orientation { get; init; }
public float Scale { get; init; }
public float WingPhaseRadians { get; init; }
public float BankRadians { get; init; }
public float VisibilityAlpha01 { get; init; }
public byte SourceKind { get; init; }
```

## Operators

```csharp
public static bool operator !=(OrbitalBirdPose left, OrbitalBirdPose right)
public static bool operator ==(OrbitalBirdPose left, OrbitalBirdPose right)
```
