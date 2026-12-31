---
title: "GroundContactPlacement"
description: "Seats an authored prop on one contact or a plane through three terrain contacts."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/GroundContactPlacement.cs)

Seats an authored prop on one contact or a plane through three terrain contacts.

```csharp
public static class GroundContactPlacement
```

## Methods

```csharp
public static bool TryFit(ReadOnlySpan<Vector3> offsets, ReadOnlySpan<Vector3> terrainContacts, out Quaternion tilt, out Vector3 origin)
```
