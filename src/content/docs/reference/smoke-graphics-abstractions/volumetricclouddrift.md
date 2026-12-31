---
title: "VolumetricCloudDrift"
description: "How far the wind has carried each noise octave, in metres, and where it blows."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/VolumetricClouds.cs)

How far the wind has carried each noise octave, in metres, and where it blows.

```csharp
public readonly struct VolumetricCloudDrift : IEquatable<VolumetricCloudDrift>
```

## Constructors

### VolumetricCloudDrift(Vector3, Vector3, Vector3, Vector3, Vector2)

```csharp
public VolumetricCloudDrift(Vector3 ExtraLarge, Vector3 Large, Vector3 Medium, Vector3 Small, Vector2 WindDirection)
```

How far the wind has carried each noise octave, in metres, and where it blows.

## Properties

```csharp
public Vector3 ExtraLarge { get; init; }
public Vector3 Large { get; init; }
public Vector3 Medium { get; init; }
public Vector3 Small { get; init; }
public Vector2 WindDirection { get; init; }
```

## Operators

```csharp
public static bool operator !=(VolumetricCloudDrift left, VolumetricCloudDrift right)
public static bool operator ==(VolumetricCloudDrift left, VolumetricCloudDrift right)
```
