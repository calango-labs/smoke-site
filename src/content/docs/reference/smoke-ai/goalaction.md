---
title: "GoalAction"
description: "Bit masks describe required facts and the facts added or removed by an action."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.AI`](/reference/smoke-ai/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/AI/GoalPlanner.cs)

Bit masks describe required facts and the facts added or removed by an action.

```csharp
public readonly struct GoalAction : IEquatable<GoalAction>
```

## Constructors

### GoalAction(uint, uint, uint, float)

```csharp
public GoalAction(uint Requires, uint Adds, uint Removes, float Cost)
```

Bit masks describe required facts and the facts added or removed by an action.

## Properties

```csharp
public uint Requires { get; init; }
public uint Adds { get; init; }
public uint Removes { get; init; }
public float Cost { get; init; }
```

## Operators

```csharp
public static bool operator !=(GoalAction left, GoalAction right)
public static bool operator ==(GoalAction left, GoalAction right)
```
