---
title: "ActivityOpportunityId"
description: "Generational handle identifying a registered opportunity in an ActivityOpportunityRegistry."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Interaction`](/reference/smoke-interaction/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Interaction/ActivityOpportunityRegistry.cs)

Generational handle identifying a registered opportunity in an [`ActivityOpportunityRegistry`](/reference/smoke-interaction/activityopportunityregistry/).

```csharp
public readonly struct ActivityOpportunityId : IEquatable<ActivityOpportunityId>
```

## Properties

```csharp
public bool IsValid { get; }
public static ActivityOpportunityId Invalid { get; }
```

## Operators

```csharp
public static bool operator !=(ActivityOpportunityId left, ActivityOpportunityId right)
public static bool operator ==(ActivityOpportunityId left, ActivityOpportunityId right)
```
