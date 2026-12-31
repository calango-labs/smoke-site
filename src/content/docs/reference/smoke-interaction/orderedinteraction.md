---
title: "OrderedInteraction"
description: "Selects the first action that offers a prompt for the current context."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Interaction`](/reference/smoke-interaction/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Interaction/OrderedInteraction.cs)

Selects the first action that offers a prompt for the current context.

```csharp
public static class OrderedInteraction
```

## Methods

```csharp
public static TAction? Resolve<TAction, TContext, TPrompt>(ReadOnlySpan<TAction> actions, in TContext context, Func<TAction, TContext, TPrompt?> getPrompt, out TPrompt? prompt) where TAction : class where TPrompt : struct
```
