---
title: "TraversalRouteSegment"
description: "Single leg of a planned contextual route."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/ContextualTraversal.cs)

Single leg of a planned contextual route.

```csharp
public readonly struct TraversalRouteSegment : IEquatable<TraversalRouteSegment>
```

## Constructors

### TraversalRouteSegment(TraversalSegmentKind, Vector3, Vector3, ContextualLinkId, int, float)

```csharp
public TraversalRouteSegment(TraversalSegmentKind Kind, Vector3 Start, Vector3 End, ContextualLinkId LinkId, int ActionTag, float Cost)
```

Single leg of a planned contextual route.

## Properties

```csharp
public TraversalSegmentKind Kind { get; init; }
public Vector3 Start { get; init; }
public Vector3 End { get; init; }
public ContextualLinkId LinkId { get; init; }
public int ActionTag { get; init; }
public float Cost { get; init; }
```

## Operators

```csharp
public static bool operator !=(TraversalRouteSegment left, TraversalRouteSegment right)
public static bool operator ==(TraversalRouteSegment left, TraversalRouteSegment right)
```

## Related types

[`ContextualLinkId`](/reference/smoke-navigation/contextuallinkid/), [`TraversalSegmentKind`](/reference/smoke-navigation/traversalsegmentkind/)
