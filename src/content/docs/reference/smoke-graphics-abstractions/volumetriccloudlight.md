---
title: "VolumetricCloudLight"
description: "A light inside the cloud layer."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/VolumetricClouds.cs)

A light inside the cloud layer. `Color` is linear.

```csharp
public readonly struct VolumetricCloudLight : IEquatable<VolumetricCloudLight>
```

## Constructors

### VolumetricCloudLight(Vector3, float, Vector3, float)

```csharp
public VolumetricCloudLight(Vector3 Position, float Radius, Vector3 Color, float Intensity)
```

A light inside the cloud layer. `Color` is linear.

## Properties

```csharp
public Vector3 Position { get; init; }
public float Radius { get; init; }
public Vector3 Color { get; init; }
public float Intensity { get; init; }
```

## Operators

```csharp
public static bool operator !=(VolumetricCloudLight left, VolumetricCloudLight right)
public static bool operator ==(VolumetricCloudLight left, VolumetricCloudLight right)
```
