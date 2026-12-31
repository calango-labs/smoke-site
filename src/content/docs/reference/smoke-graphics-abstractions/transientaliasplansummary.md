---
title: "TransientAliasPlanSummary"
description: "Aggregate aliasing efficiency metrics emitted by TransientResourceAliasPlanner."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/RenderGraph.cs)

Aggregate aliasing efficiency metrics emitted by [`TransientResourceAliasPlanner`](/reference/smoke-graphics-abstractions/transientresourcealiasplanner/).

```csharp
public readonly struct TransientAliasPlanSummary : IEquatable<TransientAliasPlanSummary>
```

## Constructors

### TransientAliasPlanSummary(int, ulong, ulong, double)

```csharp
public TransientAliasPlanSummary(int ResourceCount, ulong UnaliasedTotalBytes, ulong AliasedPeakHeapBytes, double MemorySavingsRatio)
```

Aggregate aliasing efficiency metrics emitted by [`TransientResourceAliasPlanner`](/reference/smoke-graphics-abstractions/transientresourcealiasplanner/).

## Properties

```csharp
public int ResourceCount { get; init; }
public ulong UnaliasedTotalBytes { get; init; }
public ulong AliasedPeakHeapBytes { get; init; }
public double MemorySavingsRatio { get; init; }
```

## Operators

```csharp
public static bool operator !=(TransientAliasPlanSummary left, TransientAliasPlanSummary right)
public static bool operator ==(TransientAliasPlanSummary left, TransientAliasPlanSummary right)
```
