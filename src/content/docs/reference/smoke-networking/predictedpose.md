---
title: "PredictedPose"
description: "Where to draw a predicted entity."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Networking`](/reference/smoke-networking/), assembly `Smoke.Networking`, [source](/source/src/Smoke.Networking/PredictionTypes.cs)

Where to draw a predicted entity.

```csharp
public readonly struct PredictedPose : IEquatable<PredictedPose>
```

## Constructors

### PredictedPose(Vector3, Quaternion)

```csharp
public PredictedPose(Vector3 Position, Quaternion Orientation)
```

Where to draw a predicted entity.

## Properties

```csharp
public Vector3 Position { get; init; }
public Quaternion Orientation { get; init; }
```

## Operators

```csharp
public static bool operator !=(PredictedPose left, PredictedPose right)
public static bool operator ==(PredictedPose left, PredictedPose right)
```
