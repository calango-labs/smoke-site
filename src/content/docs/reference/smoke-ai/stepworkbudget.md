---
title: "StepWorkBudget"
description: "Deterministic work admission."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.AI`](/reference/smoke-ai/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/AI/StepWorkBudget.cs)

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
