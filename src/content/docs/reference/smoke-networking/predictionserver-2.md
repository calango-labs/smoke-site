---
title: "PredictionServer<TInput, TState>"
description: "Simulates the players of a NetworkServer from the inputs their clients send."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Networking`](/reference/smoke-networking/), assembly `Smoke.Networking`, [source](/source/src/Smoke.Networking/PredictionServer.cs)

Simulates the players of a [`NetworkServer`](/reference/smoke-networking/networkserver/) from the inputs their clients send. Each tick, update the server, call [`PredictionServer.Step`](/reference/smoke-networking/predictionserver-2/), apply the game's own changes with [`PredictionServer.SetState`](/reference/smoke-networking/predictionserver-2/), then call [`PredictionServer.Send`](/reference/smoke-networking/predictionserver-2/). Prediction is not thread safe.

```csharp
public sealed class PredictionServer<TInput, TState> where TInput : unmanaged where TState : unmanaged
```

A step consumes one input per player, in order. An input that has not arrived is substituted, and ignored when it arrives later. A player whose inputs stopped is frozen after [`PredictionOptions.MaxSubstitutedTicks`](/reference/smoke-networking/predictionoptions/) steps. A client that keeps producing inputs faster than this server steps is disconnected with [`NetworkDisconnectReason.ProtocolError`](/reference/smoke-networking/networkdisconnectreason/), so call [`PredictionServer.Step`](/reference/smoke-networking/predictionserver-2/) once per [`PredictionOptions.TickInterval`](/reference/smoke-networking/predictionoptions/) of real time.

The state reaches only the owning client. To show a player to others, replicate it with a [`ReplicationServer`](/reference/smoke-networking/replicationserver/) from [`PredictionServer.TryGetState`](/reference/smoke-networking/predictionserver-2/).

## Constructors

```csharp
public PredictionServer(NetworkServer server, IPredictionSimulation<TInput, TState> simulation, PredictionOptions? options = null)
```

## Methods

### Add(int, in TState)

```csharp
public bool Add(int connectionId, in TState state)
```

Starts simulating a connected client from a state. Call it for each player, for example on [`NetworkEventType.Connected`](/reference/smoke-networking/networkeventtype/). Returns false when the client is not connected.

### Remove(int)

```csharp
public bool Remove(int connectionId)
```

Stops simulating a player. Disconnecting does this too.

### SetState(int, in TState)

```csharp
public bool SetState(int connectionId, in TState state)
```

Replaces the state of a player, for example to respawn it or push it back. Its client corrects itself.

### GetLastProcessedInput(int)

```csharp
public uint GetLastProcessedInput(int connectionId)
```

The sequence of the last input consumed for a player, or 0.

### Step()

```csharp
public void Step()
```

Advances every player by one tick.

### Send()

```csharp
public void Send()
```

Sends each player its state and the sequence of the input that state includes.

Signatures without a description:

```csharp
public bool TryGetState(int connectionId, out TState state)
```

## Related types

[`NetworkServer`](/reference/smoke-networking/networkserver/), [`PredictionOptions`](/reference/smoke-networking/predictionoptions/)
