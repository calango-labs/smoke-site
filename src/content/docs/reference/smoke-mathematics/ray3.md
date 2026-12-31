---
title: "Ray3"
description: "A 3D ray with origin and unit direction."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Mathematics`](/reference/smoke-mathematics/), assembly `Smoke.Mathematics`, [source](/source/src/Smoke.Mathematics/Primitives3.cs)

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
