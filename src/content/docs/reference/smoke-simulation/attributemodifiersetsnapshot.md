---
title: "AttributeModifierSetSnapshot"
description: "Serializable snapshot of an AttributeModifierSet."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Simulation`](/reference/smoke-simulation/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Simulation/AttributeModifierSet.cs)

Serializable snapshot of an [`AttributeModifierSet`](/reference/smoke-simulation/attributemodifierset/).

```csharp
public sealed record AttributeModifierSetSnapshot : IEquatable<AttributeModifierSetSnapshot>
```

## Constructors

### AttributeModifierSetSnapshot(ulong, AttributeDefinition\[\], AttributeModifierRecord\[\])

```csharp
public AttributeModifierSetSnapshot(ulong NextHandle, AttributeDefinition[] Definitions, AttributeModifierRecord[] Modifiers)
```

Serializable snapshot of an [`AttributeModifierSet`](/reference/smoke-simulation/attributemodifierset/).

## Properties

```csharp
public ulong NextHandle { get; init; }
public AttributeDefinition[] Definitions { get; init; }
public AttributeModifierRecord[] Modifiers { get; init; }
```

## Operators

```csharp
public static bool operator !=(AttributeModifierSetSnapshot? left, AttributeModifierSetSnapshot? right)
public static bool operator ==(AttributeModifierSetSnapshot? left, AttributeModifierSetSnapshot? right)
```

## Related types

[`AttributeDefinition`](/reference/smoke-simulation/attributedefinition/), [`AttributeModifierRecord`](/reference/smoke-simulation/attributemodifierrecord/)
