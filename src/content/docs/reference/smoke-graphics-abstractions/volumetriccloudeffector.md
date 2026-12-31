---
title: "VolumetricCloudEffector"
description: "Adds (positive power) or carves (negative power) cloud inside a sphere."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/VolumetricClouds.cs)

Adds (positive power) or carves (negative power) cloud inside a sphere.

```csharp
public readonly struct VolumetricCloudEffector : IEquatable<VolumetricCloudEffector>
```

## Constructors

### VolumetricCloudEffector(Vector3, float, float)

```csharp
public VolumetricCloudEffector(Vector3 Position, float Radius, float Power)
```

Adds (positive power) or carves (negative power) cloud inside a sphere.

## Properties

```csharp
public Vector3 Position { get; init; }
public float Radius { get; init; }
public float Power { get; init; }
```

## Operators

```csharp
public static bool operator !=(VolumetricCloudEffector left, VolumetricCloudEffector right)
public static bool operator ==(VolumetricCloudEffector left, VolumetricCloudEffector right)
```
