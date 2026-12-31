---
title: "ActivityPose"
description: "Position and unit orientation of an activity slot in 3D space."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Interaction`](/reference/smoke-interaction/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Interaction/ActivityOpportunityRegistry.cs)

Position and unit orientation of an activity slot in 3D space.

```csharp
public readonly struct ActivityPose : IEquatable<ActivityPose>
```

## Constructors

```csharp
public ActivityPose(Vector3 position, Quaternion orientation)
```

## Properties

```csharp
public Vector3 Position { get; }
public Quaternion Orientation { get; }
```

## Methods

```csharp
public static ActivityPose At(Vector3 position)
```

## Operators

```csharp
public static bool operator !=(ActivityPose left, ActivityPose right)
public static bool operator ==(ActivityPose left, ActivityPose right)
```
