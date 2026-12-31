---
title: "VegetationCrushTracker"
description: "Fixed-capacity, zero-allocation tracker for temporary flattened vegetation impressions under vehicle wheels."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/VegetationCrushTracker.cs)

Fixed-capacity, zero-allocation tracker for temporary flattened vegetation impressions under vehicle wheels.

```csharp
public sealed class VegetationCrushTracker
```

## Constructors

```csharp
public VegetationCrushTracker()
```

## Fields

```csharp
public const int Capacity = 32
```

## Properties

```csharp
public int ActiveCount { get; }
```

## Methods

### RecordWheelContact(Vector3, float, float)

```csharp
public void RecordWheelContact(Vector3 worldPosition, float wheelRadiusMeters, float speedMetersPerSecond)
```

Records or refreshes a crushed wheel footprint at `worldPosition`.

### Step(float)

```csharp
public void Step(float deltaSeconds)
```

Recovers active vegetation crush impressions smoothly back toward zero.

### EvaluateFlattenAt(Vector3)

```csharp
public float EvaluateFlattenAt(Vector3 worldPosition)
```

Evaluates the maximum vegetation flatten factor \[0, 1\] at `worldPosition` in XZ.

Signatures without a description:

```csharp
public void Clear()
```
