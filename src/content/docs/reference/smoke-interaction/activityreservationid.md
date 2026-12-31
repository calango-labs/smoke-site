---
title: "ActivityReservationId"
description: "Generational handle identifying a single slot reservation in an ActivityOpportunityRegistry."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Interaction`](/reference/smoke-interaction/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Interaction/ActivityOpportunityRegistry.cs)

Generational handle identifying a single slot reservation in an [`ActivityOpportunityRegistry`](/reference/smoke-interaction/activityopportunityregistry/).

```csharp
public readonly struct ActivityReservationId : IEquatable<ActivityReservationId>
```

## Properties

```csharp
public bool IsValid { get; }
public static ActivityReservationId Invalid { get; }
```

## Operators

```csharp
public static bool operator !=(ActivityReservationId left, ActivityReservationId right)
public static bool operator ==(ActivityReservationId left, ActivityReservationId right)
```
