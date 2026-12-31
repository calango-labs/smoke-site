---
title: "VaultArmChain"
description: "Joint indices and elbow pole hint for one arm chain solved by VaultIkSolver."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/VaultIkSolver.cs)

Joint indices and elbow pole hint for one arm chain solved by [`VaultIkSolver`](/reference/smoke-animation/vaultiksolver/).

```csharp
public readonly struct VaultArmChain : IEquatable<VaultArmChain>
```

## Constructors

### VaultArmChain(int, int, int, Vector3)

```csharp
public VaultArmChain(int UpperArmJoint, int ForearmJoint, int HandJoint, Vector3 ElbowPoleLocalOffset)
```

Joint indices and elbow pole hint for one arm chain solved by [`VaultIkSolver`](/reference/smoke-animation/vaultiksolver/).

## Properties

```csharp
public int UpperArmJoint { get; init; }
public int ForearmJoint { get; init; }
public int HandJoint { get; init; }
public Vector3 ElbowPoleLocalOffset { get; init; }
```

## Operators

```csharp
public static bool operator !=(VaultArmChain left, VaultArmChain right)
public static bool operator ==(VaultArmChain left, VaultArmChain right)
```
