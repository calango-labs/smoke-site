---
title: "SimulationLodHandle"
description: "Generational handle identifying a registered entity in a SimulationCadenceScheduler."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/SimulationCadenceLod.cs)

Generational handle identifying a registered entity in a [`SimulationCadenceScheduler`](/reference/smoke-world/simulationcadencescheduler/).

```csharp
public readonly struct SimulationLodHandle : IEquatable<SimulationLodHandle>
```

## Properties

```csharp
public static SimulationLodHandle Invalid { get; }
public bool IsValid { get; }
public int SlotIndex { get; }
public uint Generation { get; }
```

## Operators

```csharp
public static bool operator !=(SimulationLodHandle left, SimulationLodHandle right)
public static bool operator ==(SimulationLodHandle left, SimulationLodHandle right)
```
