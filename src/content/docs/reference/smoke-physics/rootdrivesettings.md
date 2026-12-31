---
title: "RootDriveSettings"
description: "Explicit, optional single-body root drive settings."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/ArticulatedBodyRig.cs)

Explicit, optional single-body root drive settings. Disabled by default so rigs respond freely to gravity.

```csharp
public readonly struct RootDriveSettings : IEquatable<RootDriveSettings>
```

## Constructors

### RootDriveSettings(bool, bool, float, float, float, float, float, float)

```csharp
public RootDriveSettings(bool EnableOrientationDrive = false, bool EnablePositionDrive = false, float SpringFrequency = 10, float DampingRatio = 1, float MaxTorque = 0, float MaxForce = 0, float MaxAngularSpeed = 12, float MaxLinearSpeed = 10)
```

Explicit, optional single-body root drive settings. Disabled by default so rigs respond freely to gravity.

## Properties

```csharp
public bool EnableOrientationDrive { get; init; }
public bool EnablePositionDrive { get; init; }
public float SpringFrequency { get; init; }
public float DampingRatio { get; init; }
public float MaxTorque { get; init; }
public float MaxForce { get; init; }
public float MaxAngularSpeed { get; init; }
public float MaxLinearSpeed { get; init; }
public static RootDriveSettings Disabled { get; }
```

## Operators

```csharp
public static bool operator !=(RootDriveSettings left, RootDriveSettings right)
public static bool operator ==(RootDriveSettings left, RootDriveSettings right)
```
