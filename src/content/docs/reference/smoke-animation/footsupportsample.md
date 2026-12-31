---
title: "FootSupportSample"
description: "World-space support sample under one foot, including optional moving-support velocity."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/FootAnchorController.cs)

World-space support sample under one foot, including optional moving-support velocity.

```csharp
public readonly struct FootSupportSample : IEquatable<FootSupportSample>
```

## Constructors

### FootSupportSample(bool, Vector3, Vector3, Vector3, float)

```csharp
public FootSupportSample(bool HasGround, Vector3 GroundPointWorld, Vector3 GroundNormalWorld, Vector3 SupportVelocityWorld = default, float SupportYawDeltaRadians = 0)
```

World-space support sample under one foot, including optional moving-support velocity.

## Properties

```csharp
public bool HasGround { get; init; }
public Vector3 GroundPointWorld { get; init; }
public Vector3 GroundNormalWorld { get; init; }
public Vector3 SupportVelocityWorld { get; init; }
public float SupportYawDeltaRadians { get; init; }
```

## Operators

```csharp
public static bool operator !=(FootSupportSample left, FootSupportSample right)
public static bool operator ==(FootSupportSample left, FootSupportSample right)
```
