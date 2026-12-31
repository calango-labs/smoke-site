---
title: "ApproachCandidateValidator"
description: "Consumer callback validating and optionally projecting a candidate approach position (e.g., onto a navmesh, verifying reachability or line-of-sight) and returning a game-defined preference score (higher is better)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.AI`](/reference/smoke-ai/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/AI/ApproachReservation.cs)

Consumer callback validating and optionally projecting a candidate approach position (e.g., onto a navmesh, verifying reachability or line-of-sight) and returning a game-defined preference score (higher is better).

```csharp
public delegate bool ApproachCandidateValidator(Vector3 candidatePosition, out Vector3 projectedPosition, out float score)
```

## Constructors

```csharp
public ApproachCandidateValidator(object @object, nint method)
```

## Methods

```csharp
public virtual bool Invoke(Vector3 candidatePosition, out Vector3 projectedPosition, out float score)
public virtual IAsyncResult BeginInvoke(Vector3 candidatePosition, out Vector3 projectedPosition, out float score, AsyncCallback callback, object @object)
public virtual bool EndInvoke(out Vector3 projectedPosition, out float score, IAsyncResult result)
```
