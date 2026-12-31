---
title: "TransientResourceAliasPlanner"
description: "Zero-allocation lifetime-interval memory aliaser for transient render-graph targets."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/RenderGraph.cs)

Zero-allocation lifetime-interval memory aliaser for transient render-graph targets. Packs non-overlapping pass lifetimes onto shared heap offsets to minimize transient VRAM footprint.

```csharp
public sealed class TransientResourceAliasPlanner
```

## Constructors

```csharp
public TransientResourceAliasPlanner(int maxResources = 64)
```

## Properties

```csharp
public int MaxResources { get; }
```

## Methods

### Plan(ReadOnlySpan&lt;TransientImageDescriptor>, Span&lt;TransientMemoryPlacement>)

```csharp
public TransientAliasPlanSummary Plan(ReadOnlySpan<TransientImageDescriptor> descriptors, Span<TransientMemoryPlacement> placements)
```

Computes physical heap placements for `descriptors` into `placements` without allocating managed heap memory.

## Related types

[`TransientAliasPlanSummary`](/reference/smoke-graphics-abstractions/transientaliasplansummary/), [`TransientImageDescriptor`](/reference/smoke-graphics-abstractions/transientimagedescriptor/), [`TransientMemoryPlacement`](/reference/smoke-graphics-abstractions/transientmemoryplacement/)
