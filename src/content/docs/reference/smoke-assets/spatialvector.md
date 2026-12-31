---
title: "SpatialVector"
description: "3D coordinate vector for spatial inspection and headless dumps."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/SceneDocument.cs)

3D coordinate vector for spatial inspection and headless dumps.

```csharp
public sealed record SpatialVector : IEquatable<SpatialVector>
```

## Constructors

### SpatialVector(float, float, float)

```csharp
public SpatialVector(float X, float Y, float Z)
```

3D coordinate vector for spatial inspection and headless dumps.

## Properties

```csharp
public float X { get; init; }
public float Y { get; init; }
public float Z { get; init; }
```

## Methods

```csharp
public static SpatialVector From(Vector3 v)
```

## Operators

```csharp
public static bool operator !=(SpatialVector? left, SpatialVector? right)
public static bool operator ==(SpatialVector? left, SpatialVector? right)
```
