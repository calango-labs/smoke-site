---
title: "VaultIkTargets"
description: "Model-space hand placement and foot clearance targets during obstacle vaulting or mantling."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/VaultIkSolver.cs)

Model-space hand placement and foot clearance targets during obstacle vaulting or mantling.

```csharp
public readonly struct VaultIkTargets : IEquatable<VaultIkTargets>
```

## Constructors

### VaultIkTargets(bool, Vector3, float, bool, Vector3, float, bool, float, float, bool, float, float)

```csharp
public VaultIkTargets(bool HasLeftHand, Vector3 LeftHandModelSpace, float LeftHandWeight, bool HasRightHand, Vector3 RightHandModelSpace, float RightHandWeight, bool HasLeftFoot, float LeftFootMinYModelSpace, float LeftFootWeight, bool HasRightFoot, float RightFootMinYModelSpace, float RightFootWeight)
```

Model-space hand placement and foot clearance targets during obstacle vaulting or mantling.

## Properties

```csharp
public bool HasLeftHand { get; init; }
public Vector3 LeftHandModelSpace { get; init; }
public float LeftHandWeight { get; init; }
public bool HasRightHand { get; init; }
public Vector3 RightHandModelSpace { get; init; }
public float RightHandWeight { get; init; }
public bool HasLeftFoot { get; init; }
public float LeftFootMinYModelSpace { get; init; }
public float LeftFootWeight { get; init; }
public bool HasRightFoot { get; init; }
public float RightFootMinYModelSpace { get; init; }
public float RightFootWeight { get; init; }
```

## Operators

```csharp
public static bool operator !=(VaultIkTargets left, VaultIkTargets right)
public static bool operator ==(VaultIkTargets left, VaultIkTargets right)
```
