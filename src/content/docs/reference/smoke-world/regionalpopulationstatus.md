---
title: "RegionalPopulationStatus"
description: "Outcome of a validated RegionalPopulation operation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/RegionalPopulation.cs)

Outcome of a validated [`RegionalPopulation`](/reference/smoke-world/regionalpopulation/) operation.

```csharp
public enum RegionalPopulationStatus : byte
```

## Values

- `Succeeded = 0`
- `InvalidRegion = 1`
- `InvalidCount = 2`
- `SameRegion = 3`
- `InsufficientAggregate = 4`
- `Overflow = 5`
- `DuplicateActiveId = 6`
- `UnknownActiveId = 7`
- `ActivationRejected = 8`
- `MismatchedSpans = 9`
