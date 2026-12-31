---
title: "GoalPlanner"
description: "Depth-limited forward search."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.AI`](/reference/smoke-ai/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/AI/GoalPlanner.cs)

Depth-limited forward search. Execute the first action and replan from observed facts.

```csharp
public static class GoalPlanner
```

## Methods

### FirstAction(uint, uint, ReadOnlySpan&lt;GoalAction>, int, int)

```csharp
public static int FirstAction(uint facts, uint goal, ReadOnlySpan<GoalAction> actions, int depth, int expansionBudget)
```

- Returns: Index of the first action in the cheapest complete plan found, or -1 if none is needed or found.

## Related types

[`GoalAction`](/reference/smoke-ai/goalaction/)
