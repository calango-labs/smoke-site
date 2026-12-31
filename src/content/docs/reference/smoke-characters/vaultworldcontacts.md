---
title: "VaultWorldContacts"
description: "World-space hand support and foot clearance contacts during an active vault or ledge mantle."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/ObstacleTraversalController.cs)

World-space hand support and foot clearance contacts during an active vault or ledge mantle.

```csharp
public readonly struct VaultWorldContacts : IEquatable<VaultWorldContacts>
```

## Constructors

### VaultWorldContacts(bool, Vector3, float, bool, Vector3, float, bool, float, float, float, float, float)

```csharp
public VaultWorldContacts(bool HasLeftHand, Vector3 LeftHandWorld, float LeftHandWeight, bool HasRightHand, Vector3 RightHandWorld, float RightHandWeight, bool HasFootClearance, float LeftFootMinYWorld, float RightFootMinYWorld, float FootWeight, float CrestSupportWeight = 0, float CrestY = 0)
```

World-space hand support and foot clearance contacts during an active vault or ledge mantle.

## Properties

```csharp
public bool HasLeftHand { get; init; }
public Vector3 LeftHandWorld { get; init; }
public float LeftHandWeight { get; init; }
public bool HasRightHand { get; init; }
public Vector3 RightHandWorld { get; init; }
public float RightHandWeight { get; init; }
public bool HasFootClearance { get; init; }
public float LeftFootMinYWorld { get; init; }
public float RightFootMinYWorld { get; init; }
public float FootWeight { get; init; }
public float CrestSupportWeight { get; init; }
public float CrestY { get; init; }
```

## Operators

```csharp
public static bool operator !=(VaultWorldContacts left, VaultWorldContacts right)
public static bool operator ==(VaultWorldContacts left, VaultWorldContacts right)
```
