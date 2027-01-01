---
title: "PredictionOptions"
description: "Settings of a PredictionServer<TInput, TState> and its clients."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Networking`](/reference/smoke-networking/), assembly `Smoke.Networking`, [source](/source/src/Smoke.Networking/PredictionTypes.cs)

Settings of a [`PredictionServer<TInput, TState>`](/reference/smoke-networking/predictionserver-2/) and its clients.

```csharp
public sealed class PredictionOptions
```

[`PredictionOptions.TickInterval`](/reference/smoke-networking/predictionoptions/) and [`PredictionOptions.JitterBufferTicks`](/reference/smoke-networking/predictionoptions/), and the sizes of the input and state types, must be equal on both sides. A server denies a client that differs with [`NetworkDisconnectReason.ConfigurationMismatch`](/reference/smoke-networking/networkdisconnectreason/).

## Constructors

```csharp
public PredictionOptions()
```

## Properties

### TickInterval

```csharp
public TimeSpan TickInterval { get; init; }
```

The duration of one simulation step and of one input.

### JitterBufferTicks

```csharp
public int JitterBufferTicks { get; init; }
```

The spare inputs the server keeps waiting, from 0 to 16. Each hides one tick of jitter and adds one tick of delay before other players see an action.

### MaxBufferedInputs

```csharp
public int MaxBufferedInputs { get; init; }
```

The most inputs waiting on the server. A larger backlog, left by a network stall, is skipped down to the jitter buffer.

### InputRedundancy

```csharp
public int InputRedundancy { get; init; }
```

The unacknowledged inputs repeated in each datagram, from 1 to 32. One is lost only when every datagram that carried it is lost.

### MaxSubstitutedTicks

```csharp
public int MaxSubstitutedTicks { get; init; }
```

The ticks a server keeps moving a player whose inputs stopped before it freezes that player until they resume.

### SmoothingHalfLife

```csharp
public TimeSpan SmoothingHalfLife { get; init; }
```

The time in which half of a visible correction fades out.

### SnapDistance

```csharp
public float SnapDistance { get; init; }
```

A correction farther than this, in world units, is shown at once.
