---
title: "ChunkedEventLog<T>.Builder"
description: "Mutable append-only builder whose completed blocks become immutable and shared across captures."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Core`](/reference/smoke-core/), assembly `Smoke.Core`, [source](/source/src/Smoke.Core/ChunkedEventLog.cs)

Mutable append-only builder whose completed blocks become immutable and shared across captures.

```csharp
public sealed class ChunkedEventLog<T>.Builder
```

## Constructors

### Builder(ChunkedEventLog&lt;T>)

```csharp
public Builder(ChunkedEventLog<T> initial)
```

Mutable append-only builder whose completed blocks become immutable and shared across captures.

Signatures without a description:

```csharp
public Builder()
```

## Properties

```csharp
public int Count { get; }
public int Capacity { get; }
public T this[int index] { get; }
```

## Methods

```csharp
public void Add(T entry)
public ChunkedEventLog<T> Capture()
```

## Related types

[`ChunkedEventLog<T>`](/reference/smoke-core/chunkedeventlog-1/)
