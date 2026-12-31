---
title: "NavigationAgentStatus"
description: "Where a NavigationAgent stands in its route."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](/source/src/Smoke.Navigation/NavigationAgent.cs)

Where a [`NavigationAgent`](/reference/smoke-navigation/navigationagent/) stands in its route.

```csharp
public enum NavigationAgentStatus
```

## Values

- `Moving = 0`: The agent has legs left to walk.
- `Arrived = 1`: The agent finished its route at its goal.
- `Unreachable = 2`: No route reaches the goal. The agent stops at the end of its route and retries after each obstacle change.
