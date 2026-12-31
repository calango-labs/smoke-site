---
title: "TraversalSegmentKind"
description: "Distinguishes ordinary walkable segments from segments requiring a consumer-implemented traversal action."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/ContextualTraversal.cs)

Distinguishes ordinary walkable segments from segments requiring a consumer-implemented traversal action.

```csharp
public enum TraversalSegmentKind : byte
```

## Values

- `Walk = 0`
- `ContextualAction = 1`
