---
title: "OccluderBox"
description: "Oriented bounding volume representing a solid world-space occluder for CPU visibility culling."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/SoftwareOcclusionBuffer.cs)

Oriented bounding volume representing a solid world-space occluder for CPU visibility culling.

```csharp
public readonly struct OccluderBox : IEquatable<OccluderBox>
```

## Constructors

### OccluderBox(Vector3, Vector3, Quaternion)

```csharp
public OccluderBox(Vector3 Center, Vector3 HalfExtents, Quaternion Rotation)
```

Oriented bounding volume representing a solid world-space occluder for CPU visibility culling.

Signatures without a description:

```csharp
public OccluderBox(Vector3 center, Vector3 halfExtents)
```

## Properties

```csharp
public Vector3 Center { get; init; }
public Vector3 HalfExtents { get; init; }
public Quaternion Rotation { get; init; }
```

## Methods

```csharp
public static OccluderBox CreateValidated(Vector3 center, Vector3 halfExtents, Quaternion rotation)
```

## Operators

```csharp
public static bool operator !=(OccluderBox left, OccluderBox right)
public static bool operator ==(OccluderBox left, OccluderBox right)
```
