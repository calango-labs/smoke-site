---
title: "ApproachReservation"
description: "Tests whether two planned approaches overlap near a common destination and selects spaced approach positions."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.AI`](/reference/smoke-ai/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/AI/ApproachReservation.cs)

Tests whether two planned approaches overlap near a common destination and selects spaced approach positions.

```csharp
public static class ApproachReservation
```

## Methods

### TrySelectPosition(in ApproachRingQuery, Vector3, ReadOnlySpan&lt;Vector3>, out Vector3, ApproachCandidateValidator?)

```csharp
public static bool TrySelectPosition(in ApproachRingQuery query, Vector3 agentPosition, ReadOnlySpan<Vector3> reservedPositions, out Vector3 selectedPosition, ApproachCandidateValidator? validator = null)
```

Deterministically selects a spaced 3D approach position around [`ApproachRingQuery.TargetPosition`](/reference/smoke-ai/approachringquery/), avoiding `reservedPositions` within [`ApproachRingQuery.AgentClearanceMeters`](/reference/smoke-ai/approachringquery/) and delegating navmesh projection, line-of-sight, and custom scoring to `validator`. Zero heap allocations.

Signatures without a description:

```csharp
public static bool Overlaps(Vector3 first, Vector3 second, float clearance)
```

## Related types

[`ApproachCandidateValidator`](/reference/smoke-ai/approachcandidatevalidator/), [`ApproachRingQuery`](/reference/smoke-ai/approachringquery/)
