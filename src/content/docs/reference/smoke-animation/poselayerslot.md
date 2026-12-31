---
title: "PoseLayerSlot"
description: "Named pose layer slot with explicit stage, priority, and optional joint mask (null = full body)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/PoseLayerPipeline.cs)

Named pose layer slot with explicit stage, priority, and optional joint mask (`null` = full body).

```csharp
public readonly struct PoseLayerSlot : IEquatable<PoseLayerSlot>
```

## Constructors

### PoseLayerSlot(string, PoseLayerStage, int, BoneMask?)

```csharp
public PoseLayerSlot(string Name, PoseLayerStage Stage, int Priority, BoneMask? Mask)
```

Named pose layer slot with explicit stage, priority, and optional joint mask (`null` = full body).

## Properties

```csharp
public string Name { get; init; }
public PoseLayerStage Stage { get; init; }
public int Priority { get; init; }
public BoneMask? Mask { get; init; }
```

## Operators

```csharp
public static bool operator !=(PoseLayerSlot left, PoseLayerSlot right)
public static bool operator ==(PoseLayerSlot left, PoseLayerSlot right)
```

## Related types

[`BoneMask`](/reference/smoke-animation/bonemask/), [`PoseLayerStage`](/reference/smoke-animation/poselayerstage/)
