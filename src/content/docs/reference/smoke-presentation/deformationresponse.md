---
title: "DeformationResponse"
description: "Per-node displacement limit in meters, response scale and vertical lift per horizontal meter."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Presentation`](/reference/smoke-presentation/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Presentation/MeshDeformation.cs)

Per-node displacement limit in meters, response scale and vertical lift per horizontal meter.

```csharp
public readonly struct DeformationResponse : IEquatable<DeformationResponse>
```

## Constructors

### DeformationResponse(float, float, float)

```csharp
public DeformationResponse(float MaxDisplacement, float Compliance, float Lift = 0)
```

Per-node displacement limit in meters, response scale and vertical lift per horizontal meter.

## Properties

```csharp
public float MaxDisplacement { get; init; }
public float Compliance { get; init; }
public float Lift { get; init; }
```

## Operators

```csharp
public static bool operator !=(DeformationResponse left, DeformationResponse right)
public static bool operator ==(DeformationResponse left, DeformationResponse right)
```
