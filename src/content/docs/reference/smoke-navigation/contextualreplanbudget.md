---
title: "ContextualReplanBudget"
description: "Caps consecutive replans within a caller-controlled window to prevent unbounded replanning loops."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](/source/src/Smoke.Navigation/ContextualTraversal.cs)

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
