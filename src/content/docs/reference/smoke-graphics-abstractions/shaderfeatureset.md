---
title: "ShaderFeatureSet"
description: "Immutable, Native AOT-compatible set of shader features (up to 64 bits) supporting transitive dependency resolution, conflict checking, and canonical variant suffix formatting."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MaterialShaderVariants.cs)

Immutable, Native AOT-compatible set of shader features (up to 64 bits) supporting transitive dependency resolution, conflict checking, and canonical variant suffix formatting.

```csharp
public sealed class ShaderFeatureSet
```

## Constructors

```csharp
public ShaderFeatureSet(ReadOnlySpan<ShaderFeatureDefinition> features)
```

## Fields

```csharp
public const int MaximumFeatures = 64
```

## Properties

```csharp
public ulong DefinedMask { get; }
public int Count { get; }
```

## Methods

### ResolveMask(ulong)

```csharp
public ulong ResolveMask(ulong requestedMask)
```

Expands transitive feature dependencies and throws if any conflict or undefined bit is present.

### TryResolveMask(ulong, out ulong)

```csharp
public bool TryResolveMask(ulong requestedMask, out ulong resolvedMask)
```

Zero-allocation attempt to expand transitive dependencies and validate against conflicts.

### FormatVariantSuffix(ulong)

```csharp
public string FormatVariantSuffix(ulong resolvedMask)
```

Formats a canonical variant suffix ordered by bit index (empty string for mask 0).

Signatures without a description:

```csharp
public ulong GetMask(string featureName)
public bool TryGetMask(string featureName, out ulong mask)
```

## Related types

[`ShaderFeatureDefinition`](/reference/smoke-graphics-abstractions/shaderfeaturedefinition/)
