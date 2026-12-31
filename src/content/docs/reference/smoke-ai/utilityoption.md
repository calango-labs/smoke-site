---
title: "UtilityOption"
description: "Scored candidate action passed to UtilitySelector."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.AI`](/reference/smoke-ai/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/AI/UtilitySelector.cs)

Scored candidate action passed to [`UtilitySelector`](/reference/smoke-ai/utilityselector/).

```csharp
public readonly struct UtilityOption : IEquatable<UtilityOption>
```

## Constructors

### UtilityOption(int, float, float)

```csharp
public UtilityOption(int ActionId, float Score, float Weight = 1)
```

Scored candidate action passed to [`UtilitySelector`](/reference/smoke-ai/utilityselector/).

## Properties

```csharp
public int ActionId { get; init; }
public float Score { get; init; }
public float Weight { get; init; }
```

## Operators

```csharp
public static bool operator !=(UtilityOption left, UtilityOption right)
public static bool operator ==(UtilityOption left, UtilityOption right)
```
