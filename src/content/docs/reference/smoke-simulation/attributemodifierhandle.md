---
title: "AttributeModifierHandle"
description: "Opaque handle identifying a single modifier instance within an AttributeModifierSet."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Simulation`](/reference/smoke-simulation/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Simulation/AttributeModifierSet.cs)

Opaque handle identifying a single modifier instance within an [`AttributeModifierSet`](/reference/smoke-simulation/attributemodifierset/).

```csharp
public readonly struct AttributeModifierHandle : IEquatable<AttributeModifierHandle>
```

## Constructors

### AttributeModifierHandle(ulong)

```csharp
public AttributeModifierHandle(ulong Value)
```

Opaque handle identifying a single modifier instance within an [`AttributeModifierSet`](/reference/smoke-simulation/attributemodifierset/).

## Properties

```csharp
public ulong Value { get; init; }
public bool IsValid { get; }
```

## Operators

```csharp
public static bool operator !=(AttributeModifierHandle left, AttributeModifierHandle right)
public static bool operator ==(AttributeModifierHandle left, AttributeModifierHandle right)
```
