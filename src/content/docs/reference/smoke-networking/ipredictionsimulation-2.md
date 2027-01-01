---
title: "IPredictionSimulation<TInput, TState>"
description: "The movement rules of a predicted player, shared by PredictionServer<TInput, TState> and PredictionClient<TInput, TState>."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Networking`](/reference/smoke-networking/), assembly `Smoke.Networking`, [source](/source/src/Smoke.Networking/PredictionTypes.cs)

The movement rules of a predicted player, shared by [`PredictionServer<TInput, TState>`](/reference/smoke-networking/predictionserver-2/) and [`PredictionClient<TInput, TState>`](/reference/smoke-networking/predictionclient-2/).

```csharp
public interface IPredictionSimulation<TInput, TState> where TInput : unmanaged where TState : unmanaged
```

[`IPredictionSimulation.Step`](/reference/smoke-networking/ipredictionsimulation-2/) should depend only on its arguments and on data equal on both sides, such as the level. A client repeats it to replay inputs, so it must not have side effects such as playing sounds. Differences between machines are corrected, not fatal. The server passes inputs exactly as received: a modified client can send any bit pattern, so validate every value, for example clamp a movement axis and reject values that are not finite.

- `TInput`: One tick of player commands, copied as raw memory between machines.

- `TState`: Everything [`IPredictionSimulation.Step`](/reference/smoke-networking/ipredictionsimulation-2/) reads and writes, copied as raw memory.

## Methods

### Step(ref TState, in TInput)

```csharp
void Step(ref TState state, in TInput input)
```

Advances the state by one [`PredictionOptions.TickInterval`](/reference/smoke-networking/predictionoptions/).

### Matches(in TState, in TState)

```csharp
bool Matches(in TState predicted, in TState authoritative)
```

True when a predicted state is close enough to the server's to keep. A false result makes the client adopt the server state and replay the inputs the server has not processed.

### GetPose(in TState)

```csharp
PredictedPose GetPose(in TState state)
```

The pose a client draws for a state.

### Substitute(in TInput)

```csharp
TInput Substitute(in TInput last)
```

What the server uses for an input that did not arrive in time, given the latest one it used. The default repeats it. Override to drop one-shot commands such as a jump or a shot.

## Related types

[`PredictedPose`](/reference/smoke-networking/predictedpose/)
