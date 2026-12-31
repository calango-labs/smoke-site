---
title: "SaveCoordinator<TSnapshot>"
description: "Coordinates ordered off-thread save writes to a single exclusively owned file path."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke`](/reference/smoke/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/SaveCoordinator.cs)

Coordinates ordered off-thread save writes to a single exclusively owned file path. At most one save may be in progress and one pending; older monotonic sequence numbers are rejected.

```csharp
public sealed class SaveCoordinator<TSnapshot> : IAsyncDisposable where TSnapshot : class
```

## Constructors

```csharp
public SaveCoordinator(string path, Func<string, TSnapshot, CancellationToken, Task> writeAsync)
```

## Properties

```csharp
public string DestinationPath { get; }
```

## Methods

### EnqueueAsync(TSnapshot, long, CancellationToken)

```csharp
public Task EnqueueAsync(TSnapshot snapshot, long sequence, CancellationToken cancellationToken = default)
```

Queues `snapshot` with monotonic `sequence` (e.g., simulation tick).

### DisposeAsync()

```csharp
public ValueTask DisposeAsync()
```

Closes submissions, drains accepted saves, and releases destination ownership.
