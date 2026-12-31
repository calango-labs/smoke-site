---
title: "DirectionalLight"
description: "Primary directional light parameters in linear RGB and world/scene space."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/ViewportContracts.cs)

Primary directional light parameters in linear RGB and world/scene space.

```csharp
public readonly struct DirectionalLight : IEquatable<DirectionalLight>
```

## Constructors

```csharp
public DirectionalLight(Vector3 directionToLight, Vector3 color, float intensity = 1)
```

## Properties

### Default

```csharp
public static DirectionalLight Default { get; }
```

Default daylight direction and neutral intensity matching Smoke's baseline lighting.

Signatures without a description:

```csharp
public Vector3 DirectionToLight { get; }
public Vector3 Color { get; }
public float Intensity { get; }
```

## Operators

```csharp
public static bool operator !=(DirectionalLight left, DirectionalLight right)
public static bool operator ==(DirectionalLight left, DirectionalLight right)
```
