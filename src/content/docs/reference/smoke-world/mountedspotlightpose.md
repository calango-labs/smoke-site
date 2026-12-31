---
title: "MountedSpotlightPose"
description: "Resolved frame emission pose for a body-mounted spotlight."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/MountedSpotlightController.cs)

Resolved frame emission pose for a body-mounted spotlight.

```csharp
public readonly struct MountedSpotlightPose : IEquatable<MountedSpotlightPose>
```

## Constructors

### MountedSpotlightPose(Vector3, Vector3, Vector3, bool)

```csharp
public MountedSpotlightPose(Vector3 Origin, Vector3 Direction, Vector3 Up, bool IsActive)
```

Resolved frame emission pose for a body-mounted spotlight.

## Properties

```csharp
public Vector3 Origin { get; init; }
public Vector3 Direction { get; init; }
public Vector3 Up { get; init; }
public bool IsActive { get; init; }
```

## Operators

```csharp
public static bool operator !=(MountedSpotlightPose left, MountedSpotlightPose right)
public static bool operator ==(MountedSpotlightPose left, MountedSpotlightPose right)
```
