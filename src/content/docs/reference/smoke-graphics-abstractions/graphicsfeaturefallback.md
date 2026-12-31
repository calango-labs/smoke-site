---
title: "GraphicsFeatureFallback"
description: "Diagnostic entry explaining one automatic feature degradation or hardware limit clamp."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/GraphicsHardwareCapabilities.cs)

Diagnostic entry explaining one automatic feature degradation or hardware limit clamp.

```csharp
public readonly struct GraphicsFeatureFallback : IEquatable<GraphicsFeatureFallback>
```

## Constructors

### GraphicsFeatureFallback(GraphicsFeatureFallbackKind, string)

```csharp
public GraphicsFeatureFallback(GraphicsFeatureFallbackKind Kind, string Reason)
```

Diagnostic entry explaining one automatic feature degradation or hardware limit clamp.

## Properties

```csharp
public GraphicsFeatureFallbackKind Kind { get; init; }
public string Reason { get; init; }
```

## Operators

```csharp
public static bool operator !=(GraphicsFeatureFallback left, GraphicsFeatureFallback right)
public static bool operator ==(GraphicsFeatureFallback left, GraphicsFeatureFallback right)
```

## Related types

[`GraphicsFeatureFallbackKind`](/reference/smoke-graphics-abstractions/graphicsfeaturefallbackkind/)
