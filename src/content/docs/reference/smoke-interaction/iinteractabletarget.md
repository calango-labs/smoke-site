---
title: "IInteractableTarget"
description: "Spatial interactable candidate evaluated by InteractionResolverBase."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Interaction`](/reference/smoke-interaction/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Interaction/InteractionResolverBase.cs)

Spatial interactable candidate evaluated by [`InteractionResolverBase`](/reference/smoke-interaction/interactionresolverbase/).

```csharp
public interface IInteractableTarget
```

## Properties

```csharp
Vector3 InteractionPosition { get; }
float InteractionRadius { get; }
int InteractionPriority { get; }
bool CanInteract { get; }
```
