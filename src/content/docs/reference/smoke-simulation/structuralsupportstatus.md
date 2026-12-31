---
title: "StructuralSupportStatus"
description: "Topological support status of a piece in a StructuralSupportGraph."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Simulation`](/reference/smoke-simulation/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Simulation/StructuralSupportGraph.cs)

Topological support status of a piece in a [`StructuralSupportGraph`](/reference/smoke-simulation/structuralsupportgraph/).

```csharp
public enum StructuralSupportStatus : byte
```

## Values

- `Unsupported = 0`: No path to a loaded anchor or unloaded-region boundary exists.
- `Supported = 1`: Connected to at least one anchor in a loaded region.
- `Indeterminate = 2`: Piece lies in an unloaded region, or has no path to a loaded anchor but connects to an unloaded neighbor region where support information is incomplete.
