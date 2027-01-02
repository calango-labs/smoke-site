---
title: "MeleeContact"
description: "Checks the reach and physical clearance of a melee contact."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Combat/MeleeContact.cs)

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

[`MeleeArcQuery`](/reference/smoke-combat/meleearcquery/), [`IRaycastSource`](/reference/smoke-physics/iraycastsource/)
