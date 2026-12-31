---
title: "GraphicsHardwareAssessment"
description: "Complete hardware tier classification, safe limits, and fallback diagnostics for an adapter."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/GraphicsHardwareCapabilities.cs)

Complete hardware tier classification, safe limits, and fallback diagnostics for an adapter.

```csharp
public sealed record GraphicsHardwareAssessment : IEquatable<GraphicsHardwareAssessment>
```

## Constructors

### GraphicsHardwareAssessment(GraphicsHardwareCapabilities, GraphicsQualityLevel, string, GraphicsHardwareLimits, IReadOnlyList&lt;GraphicsFeatureFallback>)

```csharp
public GraphicsHardwareAssessment(GraphicsHardwareCapabilities Capabilities, GraphicsQualityLevel RecommendedTier, string TierReason, GraphicsHardwareLimits Limits, IReadOnlyList<GraphicsFeatureFallback> Fallbacks)
```

Complete hardware tier classification, safe limits, and fallback diagnostics for an adapter.

## Properties

```csharp
public GraphicsHardwareCapabilities Capabilities { get; init; }
public GraphicsQualityLevel RecommendedTier { get; init; }
public string TierReason { get; init; }
public GraphicsHardwareLimits Limits { get; init; }
public IReadOnlyList<GraphicsFeatureFallback> Fallbacks { get; init; }
```

## Methods

### FormatDiagnostics()

```csharp
public string FormatDiagnostics()
```

Formats a concise multi-line diagnostic summary of the chosen tier, limits, and active fallbacks.

Signatures without a description:

```csharp
public bool HasFallback(GraphicsFeatureFallbackKind kind)
```

## Operators

```csharp
public static bool operator !=(GraphicsHardwareAssessment? left, GraphicsHardwareAssessment? right)
public static bool operator ==(GraphicsHardwareAssessment? left, GraphicsHardwareAssessment? right)
```

## Related types

[`GraphicsFeatureFallback`](/reference/smoke-graphics-abstractions/graphicsfeaturefallback/), [`GraphicsFeatureFallbackKind`](/reference/smoke-graphics-abstractions/graphicsfeaturefallbackkind/), [`GraphicsHardwareCapabilities`](/reference/smoke-graphics-abstractions/graphicshardwarecapabilities/), [`GraphicsHardwareLimits`](/reference/smoke-graphics-abstractions/graphicshardwarelimits/), [`GraphicsQualityLevel`](/reference/smoke-graphics-abstractions/graphicsqualitylevel/)
