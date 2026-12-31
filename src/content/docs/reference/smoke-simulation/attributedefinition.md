---
title: "AttributeDefinition"
description: "Definition of a single attribute's base value and clamping limits."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Simulation`](/reference/smoke-simulation/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Simulation/AttributeModifierSet.cs)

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
