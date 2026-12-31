---
title: "HighCloudLayer"
description: "A thin upper deck above the volumetric layer."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/VolumetricClouds.cs)

A thin upper deck above the volumetric layer. Altitude is in metres, optical depth is vertical.

```csharp
public readonly struct HighCloudLayer : IEquatable<HighCloudLayer>
```

## Constructors

### HighCloudLayer(float, float, float)

```csharp
public HighCloudLayer(float Altitude, float Coverage, float OpticalDepth)
```

A thin upper deck above the volumetric layer. Altitude is in metres, optical depth is vertical.

## Properties

```csharp
public float Altitude { get; init; }
public float Coverage { get; init; }
public float OpticalDepth { get; init; }
```

## Operators

```csharp
public static bool operator !=(HighCloudLayer left, HighCloudLayer right)
public static bool operator ==(HighCloudLayer left, HighCloudLayer right)
```
