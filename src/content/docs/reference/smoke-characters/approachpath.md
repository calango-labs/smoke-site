---
title: "ApproachPath"
description: "The walk to the driver door: up to four points (start, at most two corners of the vehicle, the door spot), so a player on the far side walks around the vehicle instead of through it."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/VehicleApproachRoute.cs)

The walk to the driver door: up to four points (start, at most two corners of the vehicle, the door spot), so a player on the far side walks around the vehicle instead of through it. A value type for the zero-allocation frame loop.

```csharp
public struct ApproachPath
```

## Fields

```csharp
public const int MaxPoints = 4
```

## Properties

### Length

```csharp
public readonly float Length { get; }
```

Horizontal length of the walk in metres.

Signatures without a description:

```csharp
public readonly int Count { get; }
public readonly Vector3 this[int index] { get; }
public readonly Vector3 End { get; }
```

## Methods

### Straight(Vector3, Vector3)

```csharp
public static ApproachPath Straight(Vector3 start, Vector3 end)
```

A straight walk from `start` to `end`.

### PointAt(float)

```csharp
public readonly Vector3 PointAt(float distance)
```

Point `distance` metres along the path (clamped to its ends).

Signatures without a description:

```csharp
public void Add(Vector3 point)
```
