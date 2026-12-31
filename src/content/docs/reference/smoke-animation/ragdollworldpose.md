---
title: "RagdollWorldPose"
description: "A rigid body center and its orientation in world space."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/RagdollPoseBinder.cs)

A rigid body center and its orientation in world space.

```csharp
public readonly struct RagdollWorldPose : IEquatable<RagdollWorldPose>
```

## Constructors

### RagdollWorldPose(Vector3, Quaternion)

```csharp
public RagdollWorldPose(Vector3 Position, Quaternion Orientation)
```

A rigid body center and its orientation in world space.

## Properties

```csharp
public Vector3 Position { get; init; }
public Quaternion Orientation { get; init; }
```

## Operators

```csharp
public static bool operator !=(RagdollWorldPose left, RagdollWorldPose right)
public static bool operator ==(RagdollWorldPose left, RagdollWorldPose right)
```
