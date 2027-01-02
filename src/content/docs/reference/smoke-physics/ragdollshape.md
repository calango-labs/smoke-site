---
title: "RagdollShape"
description: "The size, mass and joints of the body that a RagdollRig simulates."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/RagdollShape.cs)

The size, mass and joints of the body that a [`RagdollRig`](/reference/smoke-physics/ragdollrig/) simulates. Immutable, so characters with the same body share one.

```csharp
public sealed class RagdollShape
```

## Constructors

### RagdollShape(ReadOnlySpan&lt;RagdollSegment>, float?)

```csharp
public RagdollShape(ReadOnlySpan<RagdollSegment> segments, float? mass = null)
```

- `segments`: One segment per [`RagdollBone`](/reference/smoke-physics/ragdollbone/), in its order. The limbs can have any direction.
- `mass`: The total mass in kilograms. By default it follows from the volume of the parts.
- Throws `ArgumentException`: A part is missing, or has no length or thickness.

## Properties

### Average

```csharp
public static RagdollShape Average { get; }
```

An adult of average build, 1.77 m tall and 78 kg.

### Segments

```csharp
public ReadOnlySpan<RagdollSegment> Segments { get; }
```

The measured segments, in the order of [`RagdollBone`](/reference/smoke-physics/ragdollbone/). Change a copy to adjust the body.

### Mass

```csharp
public float Mass { get; }
```

The total mass in kilograms.

### Height

```csharp
public float Height { get; }
```

The standing height in metres.

## Methods

### GetBoneFrame(RagdollBone)

```csharp
public Matrix4x4 GetBoneFrame(RagdollBone bone)
```

The frame of a part's collider on the measured character. Limbs hang along their -Y axis and look along +Z.

## Related types

[`RagdollBone`](/reference/smoke-physics/ragdollbone/), [`RagdollSegment`](/reference/smoke-physics/ragdollsegment/)
