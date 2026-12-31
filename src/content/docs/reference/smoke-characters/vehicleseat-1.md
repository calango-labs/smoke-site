---
title: "VehicleSeat<TOccupant>"
description: "Tracks seat occupancy independently of the vehicle and its entry rules."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/VehicleSeat.cs)

Tracks seat occupancy independently of the vehicle and its entry rules.

```csharp
public struct VehicleSeat<TOccupant> where TOccupant : struct
```

## Properties

```csharp
public readonly bool IsOccupied { get; }
public readonly TOccupant LastOccupant { get; }
```

## Methods

```csharp
public void Seat(TOccupant occupant)
public void Vacate()
public void Restore(bool occupied, TOccupant lastOccupant)
```
