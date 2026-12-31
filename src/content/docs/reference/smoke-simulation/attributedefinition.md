---
title: "AttributeDefinition"
description: "Definition of a single attribute's base value and clamping limits."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Simulation`](/reference/smoke-simulation/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Simulation/AttributeModifierSet.cs)

Definition of a single attribute's base value and clamping limits.

```csharp
public readonly struct AttributeDefinition : IEquatable<AttributeDefinition>
```

## Constructors

### AttributeDefinition(int, double, double, double)

```csharp
public AttributeDefinition(int AttributeId, double BaseValue, double MinValue = -Infinity, double MaxValue = Infinity)
```

Definition of a single attribute's base value and clamping limits.

## Properties

```csharp
public int AttributeId { get; init; }
public double BaseValue { get; init; }
public double MinValue { get; init; }
public double MaxValue { get; init; }
```

## Operators

```csharp
public static bool operator !=(AttributeDefinition left, AttributeDefinition right)
public static bool operator ==(AttributeDefinition left, AttributeDefinition right)
```
