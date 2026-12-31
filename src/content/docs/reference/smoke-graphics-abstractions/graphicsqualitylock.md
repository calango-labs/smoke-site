---
title: "GraphicsQualityLock"
description: "Inclusive minimum and maximum quality level constraint for a GraphicsQualityGroup."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/GraphicsQuality.cs)

Inclusive minimum and maximum quality level constraint for a [`GraphicsQualityGroup`](/reference/smoke-graphics-abstractions/graphicsqualitygroup/).

```csharp
public readonly struct GraphicsQualityLock : IEquatable<GraphicsQualityLock>
```

## Constructors

```csharp
public GraphicsQualityLock(GraphicsQualityLevel minimum, GraphicsQualityLevel maximum)
```

## Properties

```csharp
public GraphicsQualityLevel Minimum { get; }
public GraphicsQualityLevel Maximum { get; }
```

## Methods

```csharp
public GraphicsQualityLevel Clamp(GraphicsQualityLevel level)
```

## Operators

```csharp
public static bool operator !=(GraphicsQualityLock left, GraphicsQualityLock right)
public static bool operator ==(GraphicsQualityLock left, GraphicsQualityLock right)
```

## Related types

[`GraphicsQualityLevel`](/reference/smoke-graphics-abstractions/graphicsqualitylevel/)
