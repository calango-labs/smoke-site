---
title: "VehicleExitSide"
description: "Where the driver climbs out."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/VehicleExit.cs)

Where the driver climbs out.

```csharp
public enum VehicleExitSide : byte
```

## Values

- `Driver = 0`: The driver's door (left, -X).
- `Passenger = 1`: Across the bench to the passenger door (right, +X), when the driver's side is blocked.
- `Rear = 2`: Over the tailgate, when both doors are blocked.
