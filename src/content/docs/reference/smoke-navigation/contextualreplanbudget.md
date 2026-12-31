---
title: "ContextualReplanBudget"
description: "Caps consecutive replans within a caller-controlled window to prevent unbounded replanning loops."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/ContextualTraversal.cs)

Caps consecutive replans within a caller-controlled window to prevent unbounded replanning loops.

```csharp
public struct ContextualReplanBudget
```

## Constructors

```csharp
public ContextualReplanBudget(int maxReplans)
```

## Properties

```csharp
public int MaxReplans { get; }
public int UsedReplans { get; }
public int RemainingReplans { get; }
```

## Methods

```csharp
public bool TryConsume()
public void Reset()
```
