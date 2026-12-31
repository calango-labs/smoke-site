---
title: "MeleeContact"
description: "Checks the reach and physical clearance of a melee contact."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/MeleeContact.cs)

Checks the reach and physical clearance of a melee contact.

```csharp
public static class MeleeContact
```

## Methods

```csharp
public static bool CanHit(in MeleeArcQuery reach, IRaycastSource world, Vector3 attackerFeet, Vector3 targetFeet, float contactHeight, float endpointMargin)
public static bool HasClearance(IRaycastSource world, Vector3 attackerFeet, Vector3 targetFeet, float contactHeight, float endpointMargin)
```

## Related types

[`MeleeArcQuery`](/reference/smoke/meleearcquery/), [`IRaycastSource`](/reference/smoke-physics/iraycastsource/)
