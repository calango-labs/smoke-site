---
title: "StateMachine<TState>"
description: "Lightweight, zero-allocation finite-state tracker for enum-based AI and gameplay states."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.AI`](/reference/smoke-ai/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/AI/StateMachine.cs)

Lightweight, zero-allocation finite-state tracker for enum-based AI and gameplay states.

```csharp
public struct StateMachine<TState> where TState : unmanaged, Enum
```

## Properties

```csharp
public readonly TState CurrentState { get; }
public readonly TState PreviousState { get; }
public readonly float TimeInState { get; }
public readonly int TransitionCount { get; }
```

## Methods

### Initialize(TState)

```csharp
public void Initialize(TState initialState)
```

Resets the machine to `initialState` with zero elapsed time and transitions.

### TransitionTo(TState, bool)

```csharp
public bool TransitionTo(TState nextState, bool allowReenter = false)
```

Transitions to `nextState`, returning `false` if already in that state (unless `allowReenter` is `true`).

### Step(float)

```csharp
public void Step(float dt)
```

Advances [`StateMachine.TimeInState`](/reference/smoke-ai/statemachine-1/) by `dt` seconds.

### HasBeenInStateFor(float)

```csharp
public readonly bool HasBeenInStateFor(float seconds)
```

Returns `true` when the current state has been active for at least `seconds`.
