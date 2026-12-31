---
title: "VehicleExitSide"
description: "Where the driver climbs out."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Characters/VehicleExit.cs)

Where the driver climbs out.

```csharp
public enum VehicleExitSide : byte
```

## Values

- `Driver = 0`: The driver's door (left, -X).
- `Passenger = 1`: Across the bench to the passenger door (right, +X), when the driver's side is blocked.
- `Rear = 2`: Over the tailgate, when both doors are blocked.
