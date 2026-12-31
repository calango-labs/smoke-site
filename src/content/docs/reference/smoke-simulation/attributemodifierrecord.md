---
title: "AttributeModifierRecord"
description: "Serializable state of a single active modifier."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Simulation`](/reference/smoke-simulation/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Simulation/AttributeModifierSet.cs)

Serializable state of a single active modifier.

```csharp
public readonly struct AttributeModifierRecord : IEquatable<AttributeModifierRecord>
```

## Constructors

### AttributeModifierRecord(ulong, int, long, AttributeModifierOperation, double, bool, SimulationTime)

```csharp
public AttributeModifierRecord(ulong HandleValue, int AttributeId, long SourceId, AttributeModifierOperation Operation, double Value, bool HasExpiration, SimulationTime ExpiresAt)
```

Serializable state of a single active modifier.

## Properties

```csharp
public ulong HandleValue { get; init; }
public int AttributeId { get; init; }
public long SourceId { get; init; }
public AttributeModifierOperation Operation { get; init; }
public double Value { get; init; }
public bool HasExpiration { get; init; }
public SimulationTime ExpiresAt { get; init; }
```

## Operators

```csharp
public static bool operator !=(AttributeModifierRecord left, AttributeModifierRecord right)
public static bool operator ==(AttributeModifierRecord left, AttributeModifierRecord right)
```

## Related types

[`SimulationTime`](/reference/smoke-core/simulationtime/), [`AttributeModifierOperation`](/reference/smoke-simulation/attributemodifieroperation/)
