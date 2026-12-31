---
title: "SimulationCadenceScheduler"
description: "Opt-in, portable, zero-allocation-per-step simulation cadence scheduler driven by consumer-supplied relevance."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/SimulationCadenceLod.cs)

Opt-in, portable, zero-allocation-per-step simulation cadence scheduler driven by consumer-supplied relevance. Consumes [`SimulationTimeline.CurrentTime`](/reference/smoke-core/simulationtimeline/) and [`SimulationTimeline.IsPaused`](/reference/smoke-core/simulationtimeline/) without advancing or mutating the timeline. Owned by a single simulation thread.

```csharp
public sealed class SimulationCadenceScheduler
```

First execution: Entities registered with an active tier ([`SimulationCadenceTier.Full`](/reference/smoke-world/simulationcadencetier/), [`SimulationCadenceTier.Reduced`](/reference/smoke-world/simulationcadencetier/), or [`SimulationCadenceTier.Coarse`](/reference/smoke-world/simulationcadencetier/)) become eligible on the next fixed step. Their initial `ElapsedSinceLastExecution` equals `CurrentTime - RegisteredAt`, and [`SimulationCadenceDispatch.IsFirstExecution`](/reference/smoke-world/simulationcadencedispatch/) is `true`. Entities registered below the coarse threshold start [`SimulationCadenceTier.Suspended`](/reference/smoke-world/simulationcadencetier/) and do not execute until relevance rises above `CoarseThreshold + Hysteresis`.

Suspension and resumption: Suspended entities are neither eligible nor deferred and do not consume step budget. Their `LastExecutedAt` timestamp is preserved across suspension. When relevance rises back above `CoarseThreshold + Hysteresis`, the entity becomes immediately eligible on the next step (subject to budget), reports [`SimulationCadenceDispatch.IsResumedFromSuspension`](/reference/smoke-world/simulationcadencedispatch/) as `true`, and delivers the exact [`SimulationTime`](/reference/smoke-core/simulationtime/) elapsed since its last real execution.

Fairness and tie-breaking: Eligible entities in a fixed step are ordered deterministically by: (1) consecutive deferred steps descending (guaranteeing bounded wait and no starvation under any finite load with positive budget), (2) [`SimulationCadenceTier`](/reference/smoke-world/simulationcadencetier/) descending (`Full > Reduced > Coarse`), (3) consumer relevance descending, and (4) monotonic registration sequence ascending. Unregistering an entity clears all slot state and invalidates its generational handle so reused slots never inherit prior deferral or elapsed time.

## Constructors

```csharp
public SimulationCadenceScheduler(int capacity, SimulationCadencePolicy? policy = null)
```

## Properties

### LastDispatches

```csharp
public ReadOnlySpan<SimulationCadenceDispatch> LastDispatches { get; }
```

Updates admitted during the most recent [`SimulationCadenceScheduler.Step`](/reference/smoke-world/simulationcadencescheduler/) call, in deterministic dispatch order.

Signatures without a description:

```csharp
public int Capacity { get; }
public int ActiveCount { get; }
public int AvailableCount { get; }
public SimulationCadencePolicy Policy { get; }
public ulong CurrentStep { get; }
public long TotalExecutedUpdates { get; }
public long TotalDeferredUpdates { get; }
public SimulationCadenceStepResult LastStepResult { get; }
```

## Methods

### Register(float, SimulationTimeline, ulong)

```csharp
public SimulationLodHandle Register(float initialRelevance, SimulationTimeline timeline, ulong userData = 0)
```

Registers an entity with `initialRelevance` at `timeline`'s current time without advancing or mutating the timeline.

### TryRegister(float, SimulationTimeline, out SimulationLodHandle, ulong)

```csharp
public bool TryRegister(float initialRelevance, SimulationTimeline timeline, out SimulationLodHandle handle, ulong userData = 0)
```

Attempts to register an entity with `initialRelevance` at `timeline`'s current time without advancing or mutating the timeline.

### Unregister(SimulationLodHandle)

```csharp
public bool Unregister(SimulationLodHandle handle)
```

Removes a registered entity, invalidating its handle and clearing all slot timing and deferral state so subsequent registrations reusing the slot never inherit prior delay.

### SetRelevance(SimulationLodHandle, float)

```csharp
public bool SetRelevance(SimulationLodHandle handle, float relevance)
```

Updates an entity's consumer-supplied relevance and applies policy hysteresis for tier transitions and suspension/resumption. Returns `false` if `handle` is invalid or stale.

### TryGetState(SimulationLodHandle, out SimulationCadenceEntityState)

```csharp
public bool TryGetState(SimulationLodHandle handle, out SimulationCadenceEntityState state)
```

Reads the current state of a live registered entity.

### Step(SimulationTimeline, int)

```csharp
public SimulationCadenceStepResult Step(SimulationTimeline timeline, int maxUpdates)
```

Evaluates one fixed simulation step against `timeline` without advancing it, admitting up to `maxUpdates` eligible entities in fair deterministic order. When [`SimulationTimeline.IsPaused`](/reference/smoke-core/simulationtimeline/) is `true`, no updates are executed or deferred and [`SimulationCadenceScheduler.CurrentStep`](/reference/smoke-world/simulationcadencescheduler/) does not advance.

### Reset()

```csharp
public void Reset()
```

Resets all entities, counters, step state, and observed timeline watermarks.

Signatures without a description:

```csharp
public bool IsAlive(SimulationLodHandle handle)
```

## Related types

[`SimulationTimeline`](/reference/smoke-core/simulationtimeline/), [`SimulationCadenceDispatch`](/reference/smoke-world/simulationcadencedispatch/), [`SimulationCadenceEntityState`](/reference/smoke-world/simulationcadenceentitystate/), [`SimulationCadencePolicy`](/reference/smoke-world/simulationcadencepolicy/), [`SimulationCadenceStepResult`](/reference/smoke-world/simulationcadencestepresult/), [`SimulationLodHandle`](/reference/smoke-world/simulationlodhandle/)
