---
title: "ShadowCascadeCacheTracker"
description: "Allocation-free per-cascade cache tracker deciding which directional shadow cascades must re-render on a frame."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/ShadowCascadeCacheTracker.cs)

Allocation-free per-cascade cache tracker deciding which directional shadow cascades must re-render on a frame.

```csharp
public sealed class ShadowCascadeCacheTracker
```

## Constructors

```csharp
public ShadowCascadeCacheTracker()
```

## Properties

```csharp
public ShadowCascadeUpdatePolicy Policy { get; }
public uint RenderedCascadesTotal { get; }
public uint SkippedCascadesTotal { get; }
```

## Methods

```csharp
public void Configure(ShadowCascadeUpdatePolicy policy)
public void InvalidateAll()
public uint BeginFrame(Vector3 lightDirectionToLight, Vector3 worldEye, ReadOnlySpan<float> cascadeWorldRadii, int cascadeCount, float shadowDistance, int shadowMapSize, bool coarseDistantTerrain)
```

## Related types

[`ShadowCascadeUpdatePolicy`](/reference/smoke-graphics-abstractions/shadowcascadeupdatepolicy/)
