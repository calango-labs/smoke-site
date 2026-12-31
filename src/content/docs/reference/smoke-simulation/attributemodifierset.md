---
title: "AttributeModifierSet"
description: "Opt-in, domain-agnostic attribute and modifier evaluator composed with SimulationTime (microseconds)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Simulation`](/reference/smoke-simulation/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Simulation/AttributeModifierSet.cs)

Opt-in, domain-agnostic attribute and modifier evaluator composed with [`SimulationTime`](/reference/smoke-core/simulationtime/) (microseconds).

```csharp
public sealed class AttributeModifierSet
```

Evaluation order for an attribute is deterministic and independent of insertion order: `clamp((BaseValue + sum(Additive)) * (1 + sum(AdditivePercent)) * product(Multiplicative), MinValue, MaxValue)`. Within each stage, terms are accumulated in canonical sorted order so permuting modifier insertion order yields bit-identical results.

Expiration uses half-open semantics in [`SimulationTime`](/reference/smoke-core/simulationtime/) microseconds: a modifier with `ExpiresAt` is active while `currentTime < ExpiresAt` and expires when `currentTime >= ExpiresAt`.

## Constructors

```csharp
public AttributeModifierSet()
```

## Properties

### AttributeCount

```csharp
public int AttributeCount { get; }
```

Number of defined attributes.

### ModifierCount

```csharp
public int ModifierCount { get; }
```

Number of currently stored modifiers (before any un-pruned expirations).

## Methods

### DefineAttribute(int, double, double, double)

```csharp
public void DefineAttribute(int attributeId, double baseValue, double minValue = -Infinity, double maxValue = Infinity)
```

Defines or updates an attribute's base value and inclusive clamping bounds.

### SetBaseValue(int, double)

```csharp
public void SetBaseValue(int attributeId, double baseValue)
```

Updates the base value of an existing attribute.

### GetBaseValue(int)

```csharp
public double GetBaseValue(int attributeId)
```

Returns the base value of a defined attribute.

### HasAttribute(int)

```csharp
public bool HasAttribute(int attributeId)
```

Returns whether an attribute has been defined.

### AddModifier(int, long, AttributeModifierOperation, double, SimulationTime?, AttributeStackingPolicy)

```csharp
public AttributeModifierHandle AddModifier(int attributeId, long sourceId, AttributeModifierOperation operation, double value, SimulationTime? expiresAt = null, AttributeStackingPolicy stackingPolicy = AttributeStackingPolicy.Stack)
```

Adds a modifier to `attributeId` with an optional absolute expiration time in [`SimulationTime`](/reference/smoke-core/simulationtime/) microseconds.

### AddTimedModifier(int, long, AttributeModifierOperation, double, SimulationTime, SimulationTime, AttributeStackingPolicy)

```csharp
public AttributeModifierHandle AddTimedModifier(int attributeId, long sourceId, AttributeModifierOperation operation, double value, SimulationTime currentTime, SimulationTime duration, AttributeStackingPolicy stackingPolicy = AttributeStackingPolicy.Stack)
```

Adds a timed modifier that expires at `currentTime + duration`. A zero duration expires immediately (not added, returns `default`).

### RemoveModifier(AttributeModifierHandle)

```csharp
public bool RemoveModifier(AttributeModifierHandle handle)
```

Removes a single modifier by handle. Safe and idempotent if already removed or expired.

### RemoveBySource(long)

```csharp
public int RemoveBySource(long sourceId)
```

Removes all modifiers originating from `sourceId`. Returns the count removed.

### PruneExpired(SimulationTime)

```csharp
public int PruneExpired(SimulationTime currentTime)
```

Removes all modifiers whose expiration deadline satisfies `ExpiresAt <= currentTime`. Returns the number of expired modifiers removed.

### Evaluate(int, SimulationTime)

```csharp
public double Evaluate(int attributeId, SimulationTime currentTime)
```

Evaluates the current effective value of `attributeId` at `currentTime`. Expired modifiers are excluded without mutating the set; call [`AttributeModifierSet.PruneExpired`](/reference/smoke-simulation/attributemodifierset/) to reclaim them.

### EvaluateCached(int)

```csharp
public double EvaluateCached(int attributeId)
```

Evaluates the current effective value of `attributeId` using all currently stored modifiers (assuming the caller already called [`AttributeModifierSet.PruneExpired`](/reference/smoke-simulation/attributemodifierset/) for the current step). Uses per-attribute caching.

### CaptureSnapshot()

```csharp
public AttributeModifierSetSnapshot CaptureSnapshot()
```

Captures a deterministic snapshot of all definitions and active modifiers.

### Restore(AttributeModifierSetSnapshot)

```csharp
public void Restore(AttributeModifierSetSnapshot snapshot)
```

Restores definitions and modifiers from a previously captured snapshot.

### Clear()

```csharp
public void Clear()
```

Clears all attributes and modifiers.

## Related types

[`SimulationTime`](/reference/smoke-core/simulationtime/), [`AttributeModifierHandle`](/reference/smoke-simulation/attributemodifierhandle/), [`AttributeModifierOperation`](/reference/smoke-simulation/attributemodifieroperation/), [`AttributeModifierSetSnapshot`](/reference/smoke-simulation/attributemodifiersetsnapshot/), [`AttributeStackingPolicy`](/reference/smoke-simulation/attributestackingpolicy/)
