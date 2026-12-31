---
title: "FootAnchorController"
description: "Allocation-free bipedal foot anchor state machine that pins planted feet to world or moving supports, blends out smoothly on contact exit, and releases cleanly on airborne, teleport, pivot, or unreachable drift."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/FootAnchorController.cs)

Allocation-free bipedal foot anchor state machine that pins planted feet to world or moving supports, blends out smoothly on contact exit, and releases cleanly on airborne, teleport, pivot, or unreachable drift.

```csharp
public sealed class FootAnchorController
```

## Constructors

```csharp
public FootAnchorController()
```

## Fields

```csharp
public const float DefaultMaxHorizontalReachMeters = 0.22
public const float DefaultTeleportDistanceMeters = 1
public const float DefaultMaxPivotYawDeltaRadians = 0.65
public const float DefaultReleaseBlendSeconds = 0.1
public const float DefaultAnchorEngageThreshold = 0.5
```

## Properties

```csharp
public float MaxHorizontalReachMeters { get; init; }
public float TeleportDistanceMeters { get; init; }
public float MaxPivotYawDeltaRadians { get; init; }
public float ReleaseBlendSeconds { get; init; }
public float AnchorEngageThreshold { get; init; }
```

## Methods

```csharp
public void Reset()
public FootAnchorResult Step(in FootAnchorInput input, Vector3 leftFootModelPos, Vector3 rightFootModelPos, float leftSoleRestY, float rightSoleRestY)
```

## Related types

[`FootAnchorInput`](/reference/smoke-animation/footanchorinput/), [`FootAnchorResult`](/reference/smoke-animation/footanchorresult/)
