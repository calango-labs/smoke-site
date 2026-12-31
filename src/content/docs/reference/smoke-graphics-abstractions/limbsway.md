---
title: "LimbSway"
description: "The per-vertex number that lets viewport.vert sway each limb of a plant on its own: 64 + 32 * flex (0..60) + limb (0..31)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/LimbSway.cs)

The per-vertex number that lets `viewport.vert` sway each limb of a plant on its own: 64 + 32 \* flex (0..60) + limb (0..31). Flex grows from the trunk to the twigs. Every vertex of a limb, its twigs and its leaves shares the limb number.

```csharp
public static class LimbSway
```

Solid meshes multiply the tangent handedness by the code. Foliage cards, whose tangent w is the wind weight, keep it in tangent z. Codes start above the magnitudes that octahedral impostors store in tangent w and stay exact in half precision.

## Fields

### Reach

```csharp
public const float Reach = 0.8
```

The farthest `limbOffset` in `viewport.vert` moves a vertex at full wind, in metres.

Signatures without a description:

```csharp
public const float MinimumCode = 64
public const float MaximumCode = 2015
```

## Methods

### IsCoded(float)

```csharp
public static bool IsCoded(float handedness)
```

Whether a solid mesh stores a sway code in this tangent handedness.

### IsCoded(in MeshVertex)

```csharp
public static bool IsCoded(in MeshVertex vertex)
```

Whether the vertex sways with a limb, as part of a solid mesh or of a foliage card.

Signatures without a description:

```csharp
public static bool IsValidCode(float code)
```

## Related types

[`MeshVertex`](/reference/smoke-graphics-abstractions/meshvertex/)
