---
title: "ActivityReservationState"
description: "Lifecycle state of a slot reservation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Interaction`](/reference/smoke-interaction/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Interaction/ActivityOpportunityRegistry.cs)

Lifecycle state of a slot reservation.

```csharp
public enum ActivityReservationState : byte
```

## Values

- `None = 0`: The handle is invalid, stale, released, or its target opportunity was removed.
- `Reserved = 1`: The slot is reserved by an agent that has not yet started the activity.
- `Active = 2`: The agent has started the activity at the reserved slot.
