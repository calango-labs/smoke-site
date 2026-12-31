---
title: "ChunkedEventLog<T>"
description: "Read-only snapshot of an append-only event log backed by fixed-size immutable blocks."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Core`](/reference/smoke-core/), assembly `Smoke.Core`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Core/ChunkedEventLog.cs)

Read-only snapshot of an append-only event log backed by fixed-size immutable blocks. Capturing snapshots from [`ChunkedEventLog<T>.Builder`](/reference/smoke-core/chunkedeventlog-1-builder/) shares completed blocks with O(blocks) allocations.

```csharp
public sealed class ChunkedEventLog<T> : IReadOnlyList<T>, IReadOnlyCollection<T>, IEnumerable<T>, IEnumerable
```

## Fields

```csharp
public const int BlockSize = 1024
```

## Properties

```csharp
public static ChunkedEventLog<T> Empty { get; }
public int Length { get; }
public T this[int index] { get; }
```

## Methods

```csharp
public IEnumerator<T> GetEnumerator()
public static ChunkedEventLog<T> CopyFrom(ReadOnlySpan<T> entries)
```
