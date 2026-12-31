---
title: "InteractionQuery"
description: "Player or agent spatial query for selecting the best nearby interactable."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Interaction`](/reference/smoke-interaction/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Interaction/InteractionResolverBase.cs)

Player or agent spatial query for selecting the best nearby interactable.

```csharp
public readonly struct InteractionQuery : IEquatable<InteractionQuery>
```

## Constructors

### InteractionQuery(Vector3, Vector3)

```csharp
public InteractionQuery(Vector3 Origin, Vector3 Forward)
```

Player or agent spatial query for selecting the best nearby interactable.

## Properties

```csharp
public Vector3 Origin { get; init; }
public Vector3 Forward { get; init; }
```

## Operators

```csharp
public static bool operator !=(InteractionQuery left, InteractionQuery right)
public static bool operator ==(InteractionQuery left, InteractionQuery right)
```
