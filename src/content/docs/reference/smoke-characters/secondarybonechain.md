---
title: "SecondaryBoneChain"
description: "Allocation-free Verlet particle chain for secondary garment hems, backpack straps, and antennas."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/SecondaryBoneChain.cs)

Allocation-free Verlet particle chain for secondary garment hems, backpack straps, and antennas.

```csharp
public sealed class SecondaryBoneChain
```

## Constructors

```csharp
public SecondaryBoneChain(int nodeCount, float segmentLengthMeters, float damping = 0.92, float gravityScale = 1)
```

## Fields

```csharp
public const int MaxNodes = 9
```

## Properties

```csharp
public int NodeCount { get; }
public ReadOnlySpan<Vector3> Positions { get; }
```

## Methods

```csharp
public void Reset(Vector3 rootWorldPosition, Vector3 restDirectionWorld)
public void Step(Vector3 rootWorldPosition, Vector3 restDirectionWorld, Vector3 externalAccel, float deltaSeconds, ReadOnlySpan<SecondaryBoneCapsule> colliders = default)
```

## Related types

[`SecondaryBoneCapsule`](/reference/smoke-characters/secondarybonecapsule/)
