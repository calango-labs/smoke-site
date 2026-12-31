---
title: "GameEventBus"
description: "Typed, zero-allocation per-frame event bus for decoupled subsystem communication."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/GameEventBus.cs)

Typed, zero-allocation per-frame event bus for decoupled subsystem communication. Value-type events are stored in pre-allocated contiguous buffers indexed by static slot IDs.

```csharp
public sealed class GameEventBus
```

## Constructors

```csharp
public GameEventBus()
```

## Methods

### Reserve&lt;TEvent>(int)

```csharp
public void Reserve<TEvent>(int initialCapacity = 16) where TEvent : struct
```

Pre-allocates storage for `TEvent` so hot-path publishes allocate nothing.

### TryPublish&lt;TEvent>(in TEvent)

```csharp
public bool TryPublish<TEvent>(in TEvent value) where TEvent : struct
```

Never creates or grows a channel. False means the caller must handle backpressure.

### Publish&lt;TEvent>(in TEvent)

```csharp
public void Publish<TEvent>(in TEvent value) where TEvent : struct
```

Appends an event to the current frame channel.

### Read&lt;TEvent>()

```csharp
public ReadOnlySpan<TEvent> Read<TEvent>() where TEvent : struct
```

Returns all events of `TEvent` published in the current frame.

### Count&lt;TEvent>()

```csharp
public int Count<TEvent>() where TEvent : struct
```

Returns the number of `TEvent` instances published in the current frame.

### HasEvents&lt;TEvent>()

```csharp
public bool HasEvents<TEvent>() where TEvent : struct
```

Returns true if at least one `TEvent` was published in the current frame.

### Clear&lt;TEvent>()

```csharp
public void Clear<TEvent>() where TEvent : struct
```

Clears all events of a single event type without releasing its backing buffer.

### ClearAll()

```csharp
public void ClearAll()
```

Clears every event channel at the end of a frame without allocating.
