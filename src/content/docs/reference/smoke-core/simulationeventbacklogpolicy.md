---
title: "SimulationEventBacklogPolicy"
description: "Controls how a recurring event handles multiple occurrences that became due before processing."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Core`](/reference/smoke-core/), assembly `Smoke.Core`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Core/SimulationEventScheduler.cs)

Controls how a recurring event handles multiple occurrences that became due before processing.

```csharp
public enum SimulationEventBacklogPolicy : byte
```

## Values

- `FireAll = 0`: Dispatch every overdue occurrence in chronological order (subject to per-step limits).
- `Coalesce = 1`: Collapse all overdue occurrences into a single dispatch carrying the total occurrence count, preserving phase.
- `SkipToLatest = 2`: Drop earlier missed occurrences and dispatch only the latest overdue occurrence, preserving phase.
- `RescheduleFromNow = 3`: Dispatch once and schedule the next occurrence at `now + interval` instead of preserving the original phase.
