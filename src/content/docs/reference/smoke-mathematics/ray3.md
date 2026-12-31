---
title: "Ray3"
description: "A 3D ray with origin and unit direction."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Mathematics`](/reference/smoke-mathematics/), assembly `Smoke.Mathematics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Mathematics/Primitives3.cs)

A 3D ray with origin and unit direction.

```csharp
public readonly struct Ray3 : IEquatable<Ray3>
```

## Constructors

```csharp
public Ray3(Vector3 origin, Vector3 direction)
```

## Properties

```csharp
public Vector3 Origin { get; }
public Vector3 Direction { get; }
```

## Methods

```csharp
public Vector3 GetPoint(float distance)
```

## Operators

```csharp
public static bool operator !=(Ray3 left, Ray3 right)
public static bool operator ==(Ray3 left, Ray3 right)
```
