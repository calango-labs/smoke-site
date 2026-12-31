---
title: "ArticulatedRigDefinition"
description: "Immutable, anatomy-agnostic topology and physical parameters for an articulated rig (humanoid, quadruped, creature, or arbitrary mechanical/organic hierarchy of up to 64 bodies)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/ArticulatedRigDefinition.cs)

Immutable, anatomy-agnostic topology and physical parameters for an articulated rig (humanoid, quadruped, creature, or arbitrary mechanical/organic hierarchy of up to 64 bodies).

```csharp
public sealed class ArticulatedRigDefinition
```

## Constructors

```csharp
public ArticulatedRigDefinition(ReadOnlySpan<ArticulatedBodyDescriptor> bodies, ReadOnlySpan<ArticulatedJointDescriptor> joints)
```

## Fields

```csharp
public const int MaximumBodies = 64
```

## Properties

```csharp
public int BodyCount { get; }
public int JointCount { get; }
public ulong AllBodiesMask { get; }
public ReadOnlySpan<ArticulatedBodyDescriptor> Bodies { get; }
public ReadOnlySpan<ArticulatedJointDescriptor> Joints { get; }
```

## Methods

### GetParentBody(int)

```csharp
public int GetParentBody(int bodyIndex)
```

Returns the parent body index of `bodyIndex`, or -1 if it is a root body.

### GetParentJoint(int)

```csharp
public int GetParentJoint(int bodyIndex)
```

Returns the joint index connecting `bodyIndex` to its parent, or -1 if it is a root body.

### GetSubtreeMask(int)

```csharp
public ulong GetSubtreeMask(int rootBodyIndex)
```

Returns a 64-bit mask containing `rootBodyIndex` and all its descendant bodies.

### GetJointDistance(int, int)

```csharp
public int GetJointDistance(int bodyA, int bodyB)
```

Computes the number of joint hops separating `bodyA` and `bodyB` in the rig hierarchy, or -1 if the two bodies lie in disconnected subtrees. Zero heap allocations.

### GetConnectedBodies(int, Span&lt;int>)

```csharp
public int GetConnectedBodies(int bodyIndex, Span<int> destination)
```

Writes all bodies directly connected by a joint to `bodyIndex` into `destination` and returns the number of entries written. Zero heap allocations.

## Related types

[`ArticulatedBodyDescriptor`](/reference/smoke-physics/articulatedbodydescriptor/), [`ArticulatedJointDescriptor`](/reference/smoke-physics/articulatedjointdescriptor/)
