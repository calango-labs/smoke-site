---
title: "SimulationCadenceTier"
description: "Simulation update cadence tier selected from consumer-supplied relevance."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/SimulationCadenceLod.cs)

Simulation update cadence tier selected from consumer-supplied relevance.

```csharp
public enum SimulationCadenceTier : byte
```

## Values

- `Suspended = 0`: Entity is suspended and ineligible for updates until relevance rises above the resume threshold.
- `Coarse = 1`: Lowest active cadence (largest fixed-step interval).
- `Reduced = 2`: Intermediate active cadence.
- `Full = 3`: Highest active cadence (smallest fixed-step interval, typically every fixed step).
