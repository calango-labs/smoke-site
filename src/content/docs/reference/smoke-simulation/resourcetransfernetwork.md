---
title: "ResourceTransferNetwork"
description: "Opt-in, domain-agnostic discrete integer-unit directed resource transfer network with explicit two-phase planning and application, exact conservation, overflow-safe Int128 proportional contention resolution, and permutation-invariant determinism."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Simulation`](/reference/smoke-simulation/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Simulation/ResourceTransferNetwork.cs)

Opt-in, domain-agnostic discrete integer-unit directed resource transfer network with explicit two-phase planning and application, exact conservation, overflow-safe `Int128` proportional contention resolution, and permutation-invariant determinism.

```csharp
public sealed class ResourceTransferNetwork
```

Units: all stocks, capacities, and per-step limits are non-negative 64-bit integer units (`Int64`). No resource categories, recipes, or gameplay policies are imposed.

Rounding and contention order: connections are evaluated in canonical `(FromNodeId, ToNodeId, ConnectionId)` order regardless of insertion order. When multiple outgoing connections compete for a source's available stock/outflow, or multiple incoming connections compete for a receiver's remaining headroom/inflow, each receives `floor(demand * budget / totalDemand)` (computed in `Int128`) and leftover remainder units are distributed `+1` per connection in canonical order.

Moment of application: [`ResourceTransferNetwork.PlanStep`](/reference/smoke-simulation/resourcetransfernetwork/) computes simultaneous transfers against the current state without mutating stocks. [`ResourceTransferNetwork.ApplyPlannedStep`](/reference/smoke-simulation/resourcetransfernetwork/) commits still-valid planned transfers; connections removed between planning and application are skipped cleanly without violating conservation.

## Constructors

```csharp
public ResourceTransferNetwork()
```

## Properties

```csharp
public int NodeCount { get; }
public int ConnectionCount { get; }
public bool HasPendingPlan { get; }
```

## Methods

### AddNode(int, long, long, long, long)

```csharp
public void AddNode(int nodeId, long capacity, long initialStock = 0, long maxInputPerStep = 9223372036854775807, long maxOutputPerStep = 9223372036854775807)
```

Adds a node with explicit initial stock, capacity, and per-step inflow/outflow limits.

### RemoveNode(int)

```csharp
public bool RemoveNode(int nodeId)
```

Removes a node and all incident connections. Returns false if the node did not exist.

### AddConnection(int, int, int, long)

```csharp
public void AddConnection(int connectionId, int fromNodeId, int toNodeId, long capacityPerStep)
```

Adds a directed transfer connection between two existing nodes.

### RemoveConnection(int)

```csharp
public bool RemoveConnection(int connectionId)
```

Removes a directed connection. Safe to call between [`ResourceTransferNetwork.PlanStep`](/reference/smoke-simulation/resourcetransfernetwork/) and [`ResourceTransferNetwork.ApplyPlannedStep`](/reference/smoke-simulation/resourcetransfernetwork/).

### GetStock(int)

```csharp
public long GetStock(int nodeId)
```

Returns the current stock of `nodeId`.

### GetCapacity(int)

```csharp
public long GetCapacity(int nodeId)
```

Returns the storage capacity of `nodeId`.

### InjectStock(int, long)

```csharp
public long InjectStock(int nodeId, long amount)
```

External stock injection (e.g., producer). Clamped to remaining capacity; returns units actually added.

### ExtractStock(int, long)

```csharp
public long ExtractStock(int nodeId, long amount)
```

External stock extraction (e.g., consumer sink). Clamped to available stock; returns units actually removed.

### ComputeTotalStock()

```csharp
public Int128 ComputeTotalStock()
```

Computes the exact total stock across all nodes using `Int128` to avoid overflow.

### PlanStep()

```csharp
public int PlanStep()
```

Phase 1: plans simultaneous transfers for one interval without mutating node stocks. Returns the number of non-zero planned transfers.

### CopyPlannedTransfers(Span&lt;PlannedResourceTransfer>)

```csharp
public int CopyPlannedTransfers(Span<PlannedResourceTransfer> destination)
```

Copies the currently planned transfers into `destination`.

### ApplyPlannedStep()

```csharp
public int ApplyPlannedStep()
```

Phase 2: commits all planned transfers whose connection and endpoints remain valid. Returns the number of transfers actually applied.

### Step()

```csharp
public int Step()
```

Convenience method executing [`ResourceTransferNetwork.PlanStep`](/reference/smoke-simulation/resourcetransfernetwork/) followed immediately by [`ResourceTransferNetwork.ApplyPlannedStep`](/reference/smoke-simulation/resourcetransfernetwork/).

### CaptureSnapshot()

```csharp
public ResourceTransferNetworkSnapshot CaptureSnapshot()
```

Captures a deterministic snapshot of all nodes and connections.

### Restore(ResourceTransferNetworkSnapshot)

```csharp
public void Restore(ResourceTransferNetworkSnapshot snapshot)
```

Restores nodes and connections from a previously captured snapshot.

Signatures without a description:

```csharp
public void Clear()
```

## Related types

[`PlannedResourceTransfer`](/reference/smoke-simulation/plannedresourcetransfer/), [`ResourceTransferNetworkSnapshot`](/reference/smoke-simulation/resourcetransfernetworksnapshot/)
