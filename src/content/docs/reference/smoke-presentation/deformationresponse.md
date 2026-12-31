---
title: "DeformationResponse"
description: "Per-node displacement limit in meters, response scale and vertical lift per horizontal meter."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Presentation`](/reference/smoke-presentation/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Presentation/MeshDeformation.cs)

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
