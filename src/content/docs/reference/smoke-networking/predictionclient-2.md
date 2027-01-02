---
title: "PredictionClient<TInput, TState>"
description: "Predicts the local player of a NetworkClient so that it responds without waiting for the server."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Networking`](/reference/smoke-networking/), assembly `Smoke.Networking`, [source](/source/src/Smoke.Networking/PredictionClient.cs)

Predicts the local player of a [`NetworkClient`](/reference/smoke-networking/networkclient/) so that it responds without waiting for the server. Create it before the client connects. Each frame, update the client, call [`PredictionClient.Advance`](/reference/smoke-networking/predictionclient-2/), call [`PredictionClient.Predict`](/reference/smoke-networking/predictionclient-2/) as many times as it returned, then draw [`PredictionClient.TryGetPose`](/reference/smoke-networking/predictionclient-2/). Prediction is not thread safe.

```csharp
public sealed class PredictionClient<TInput, TState> where TInput : unmanaged where TState : unmanaged
```

The client applies each input at once and remembers it. When the server's state differs from what was predicted after the same input, the client adopts it and replays the later inputs. The visible jump fades out over [`PredictionOptions.SmoothingHalfLife`](/reference/smoke-networking/predictionoptions/). [`PredictionClient.Advance`](/reference/smoke-networking/predictionclient-2/) runs the input clock slightly fast or slow to keep the server's jitter buffer filled.

## Constructors

```csharp
public PredictionClient(NetworkClient client, IPredictionSimulation<TInput, TState> simulation, PredictionOptions? options = null)
```

## Properties

### IsActive

```csharp
public bool IsActive { get; }
```

True once the server has sent the first state of this player.

### State

```csharp
public TState State { get; }
```

The predicted state after the latest input.

### Sequence

```csharp
public uint Sequence { get; }
```

The sequence of the latest input.

### Corrections

```csharp
public int Corrections { get; }
```

The times a server state replaced the predicted one.

## Methods

### Advance(TimeSpan)

```csharp
public int Advance(TimeSpan elapsed)
```

Moves the input clock and fades corrections. Returns the number of inputs due, at most 8, or 0 while inactive.

### Predict(in TInput)

```csharp
public void Predict(in TInput input)
```

Applies one tick of input at once and sends it to the server. Does nothing while inactive.

### TryGetPose(out Vector3, out Quaternion)

```csharp
public bool TryGetPose(out Vector3 position, out Quaternion orientation)
```

The pose to draw now: between the last two predicted ticks, with any correction still fading.

## Related types

[`NetworkClient`](/reference/smoke-networking/networkclient/), [`PredictionOptions`](/reference/smoke-networking/predictionoptions/)
