---
title: "AttributeStackingPolicy"
description: "Policy applied when adding a modifier that matches an existing active modifier from the same source."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Simulation`](/reference/smoke-simulation/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Simulation/AttributeModifierSet.cs)

Policy applied when adding a modifier that matches an existing active modifier from the same source.

```csharp
public enum AttributeStackingPolicy : byte
```

## Values

- `Stack = 0`: Keep all modifiers independently, even from the same source.
- `Replace = 1`: Replace existing modifiers matching `(AttributeId, SourceId, Operation)`.
- `KeepStrongest = 2`: Keep the modifier with the largest effective magnitude for `(AttributeId, SourceId, Operation)`.
- `RefreshExpiration = 3`: Keep the existing value and extend expiration to the later deadline (or permanent if either has no deadline).
