---
title: "StepWorkBudget"
description: "Deterministic work admission."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.AI`](/reference/smoke-ai/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/AI/StepWorkBudget.cs)

Deterministic work admission. Unserved slots get first choice next step in circular order.

```csharp
public sealed class StepWorkBudget
```

## Constructors

```csharp
public StepWorkBudget(int slots)
```

## Properties

```csharp
public int Used { get; }
public int Deferred { get; }
```

## Methods

```csharp
public void Begin(int limit)
public bool TryTake(int slot)
public void Cancel(int slot)
```
