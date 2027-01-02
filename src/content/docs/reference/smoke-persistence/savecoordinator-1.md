---
title: "SaveCoordinator<TSnapshot>"
description: "Coordinates ordered off-thread save writes to a single exclusively owned file path."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Persistence`](/reference/smoke-persistence/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Persistence/SaveCoordinator.cs)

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
