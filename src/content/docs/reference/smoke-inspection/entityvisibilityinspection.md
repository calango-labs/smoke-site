---
title: "EntityVisibilityInspection"
description: "Separates the CPU draw-enabled flag, conservative frustum intersection, and pixel occlusion."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/InspectionContracts.cs)

Separates the CPU draw-enabled flag, conservative frustum intersection, and pixel occlusion.

```csharp
public sealed class EntityVisibilityInspection
```

## Constructors

```csharp
public EntityVisibilityInspection(bool drawEnabled, FrustumIntersection frustumIntersection, string? frustumUnavailableReason, OcclusionStatus occlusion = OcclusionStatus.Unknown, string occlusionReason = "Scene inspection observes CPU state only and does not evaluate rasterized depth or pixel occlusion.")
```

## Fields

```csharp
public const string DefaultOcclusionReason = "Scene inspection observes CPU state only and does not evaluate rasterized depth or pixel occlusion."
```

## Properties

```csharp
public bool DrawEnabled { get; }
public FrustumIntersection FrustumIntersection { get; }
public string? FrustumUnavailableReason { get; }
public OcclusionStatus Occlusion { get; }
public string OcclusionReason { get; }
public bool? IntersectsFrustum { get; }
```

## Related types

[`FrustumIntersection`](/reference/smoke-inspection/frustumintersection/), [`OcclusionStatus`](/reference/smoke-inspection/occlusionstatus/)
