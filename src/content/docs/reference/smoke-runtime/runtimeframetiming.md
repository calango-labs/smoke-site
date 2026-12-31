---
title: "RuntimeFrameTiming"
description: "CPU wall time for the update and render calls in Stopwatch ticks."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Runtime`](/reference/smoke-runtime/), assembly `Smoke.Runtime`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Runtime/SmokeRuntime.cs)

CPU wall time for the update and render calls in Stopwatch ticks.

```csharp
public readonly struct RuntimeFrameTiming : IEquatable<RuntimeFrameTiming>
```

## Constructors

### RuntimeFrameTiming(long, long)

```csharp
public RuntimeFrameTiming(long UpdateTicks, long RenderTicks)
```

CPU wall time for the update and render calls in Stopwatch ticks.

## Properties

```csharp
public long UpdateTicks { get; init; }
public long RenderTicks { get; init; }
public long UpdateAllocatedBytes { get; init; }
public long RenderAllocatedBytes { get; init; }
```

## Operators

```csharp
public static bool operator !=(RuntimeFrameTiming left, RuntimeFrameTiming right)
public static bool operator ==(RuntimeFrameTiming left, RuntimeFrameTiming right)
```
