---
title: "MorphTarget"
description: "A single named morph target containing one displacement delta per mesh vertex."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MorphTargetData.cs)

A single named morph target containing one displacement delta per mesh vertex.

```csharp
public sealed class MorphTarget
```

## Constructors

```csharp
public MorphTarget(string name, MorphTargetDelta[] deltas)
```

## Properties

```csharp
public string Name { get; }
public ReadOnlyMemory<MorphTargetDelta> Deltas { get; }
public bool HasNormalDeltas { get; }
public bool HasTangentDeltas { get; }
```

## Methods

### CreateFromOwnedArray(string, MorphTargetDelta\[\])

```csharp
public static MorphTarget CreateFromOwnedArray(string name, MorphTargetDelta[] deltas)
```

Creates a morph target by taking ownership of `deltas`, avoiding a second copy.

## Related types

[`MorphTargetDelta`](/reference/smoke-graphics-abstractions/morphtargetdelta/)
